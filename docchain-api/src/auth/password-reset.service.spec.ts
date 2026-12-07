import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AuditAction } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { createHash } from 'crypto';
import { AuditLogService } from '../audit/audit-log.service';
import { MailerService } from '../mailer/mailer.service';
import { PrismaService } from '../prisma/prisma.service';
import {
  PasswordResetService,
  RESET_TOKEN_TTL_MINUTES,
} from './password-reset.service';

jest.mock('bcrypt', () => ({ hash: jest.fn() }));

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

describe('PasswordResetService', () => {
  let service: PasswordResetService;
  let prisma: {
    user: { findUnique: jest.Mock; update: jest.Mock };
    passwordResetToken: {
      create: jest.Mock;
      deleteMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
    };
    $transaction: jest.Mock;
  };
  let mailer: { send: jest.Mock };
  let audit: { log: jest.Mock };
  let config: { get: jest.Mock };

  const user = {
    id: 'u1',
    email: 'rafa@example.com',
    name: 'Rafa',
    passwordHash: 'old',
    createdAt: new Date(),
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findUnique: jest.fn(),
        update: jest.fn().mockReturnValue('u-op'),
      },
      passwordResetToken: {
        create: jest.fn().mockResolvedValue({}),
        deleteMany: jest.fn().mockReturnValue('del-op'),
        findUnique: jest.fn(),
        update: jest.fn().mockReturnValue('t-op'),
      },
      $transaction: jest.fn().mockResolvedValue([]),
    };
    mailer = { send: jest.fn().mockResolvedValue(undefined) };
    audit = { log: jest.fn().mockResolvedValue(undefined) };
    config = {
      get: jest.fn((key: string) =>
        key === 'APP_BASE_URL' ? 'https://docchain.tech/' : undefined,
      ),
    };
    (bcrypt.hash as jest.Mock).mockReset().mockResolvedValue('new-hash');

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PasswordResetService,
        { provide: PrismaService, useValue: prisma },
        { provide: MailerService, useValue: mailer },
        { provide: AuditLogService, useValue: audit },
        { provide: ConfigService, useValue: config },
      ],
    }).compile();

    service = module.get(PasswordResetService);
  });

  describe('requestReset', () => {
    it('não faz nada (nem revela) quando o e-mail não está cadastrado', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      await expect(
        service.requestReset('ninguem@x.com'),
      ).resolves.toBeUndefined();

      expect(prisma.passwordResetToken.create).not.toHaveBeenCalled();
      expect(mailer.send).not.toHaveBeenCalled();
      expect(audit.log).not.toHaveBeenCalled();
    });

    it('guarda só o hash do token e envia o token em claro no link do e-mail', async () => {
      prisma.user.findUnique.mockResolvedValue(user);
      const before = Date.now();

      await service.requestReset(user.email);

      const data = prisma.passwordResetToken.create.mock.calls[0][0].data;
      const text: string = mailer.send.mock.calls[0][0].text;
      const token = /redefinir-senha\?token=([A-Za-z0-9_-]+)/.exec(text)![1];

      expect(token.length).toBeGreaterThanOrEqual(43);
      expect(data.tokenHash).toBe(sha256(token));
      expect(data.tokenHash).not.toBe(token);
      expect(text).toContain('https://docchain.tech/redefinir-senha?token=');
      expect(data.expiresAt.getTime() - before).toBeGreaterThanOrEqual(
        RESET_TOKEN_TTL_MINUTES * 60 * 1000 - 1000,
      );
      expect(mailer.send.mock.calls[0][0].to).toBe(user.email);
    });

    it('invalida links anteriores ainda não usados antes de criar o novo', async () => {
      prisma.user.findUnique.mockResolvedValue(user);

      await service.requestReset(user.email);

      expect(prisma.passwordResetToken.deleteMany).toHaveBeenCalledWith({
        where: { userId: 'u1', usedAt: null },
      });
      const delOrder =
        prisma.passwordResetToken.deleteMany.mock.invocationCallOrder[0];
      const createOrder =
        prisma.passwordResetToken.create.mock.invocationCallOrder[0];
      expect(delOrder).toBeLessThan(createOrder);
    });

    it('não propaga falha de SMTP (resposta igual para qualquer e-mail) e registra auditoria', async () => {
      prisma.user.findUnique.mockResolvedValue(user);
      mailer.send.mockRejectedValue(new Error('SMTP fora'));

      await expect(service.requestReset(user.email)).resolves.toBeUndefined();

      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: AuditAction.PASSWORD_RESET_REQUEST,
          userId: 'u1',
        }),
      );
    });
  });

  describe('resetPassword', () => {
    const token = 'a'.repeat(43);
    const valid = {
      id: 't1',
      userId: 'u1',
      tokenHash: sha256(token),
      usedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
    };

    it('busca pelo hash do token, troca a senha com bcrypt e marca o token como usado', async () => {
      prisma.passwordResetToken.findUnique.mockResolvedValue(valid);

      await service.resetPassword(token, 'novaSenha123');

      expect(prisma.passwordResetToken.findUnique).toHaveBeenCalledWith({
        where: { tokenHash: sha256(token) },
      });
      expect(bcrypt.hash).toHaveBeenCalledWith('novaSenha123', 12);
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: 'u1' },
        data: { passwordHash: 'new-hash' },
      });
      expect(prisma.passwordResetToken.update).toHaveBeenCalledWith({
        where: { id: 't1' },
        data: { usedAt: expect.any(Date) },
      });
      expect(prisma.$transaction).toHaveBeenCalledWith([
        'u-op',
        't-op',
        'del-op',
      ]);
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: AuditAction.PASSWORD_RESET,
          userId: 'u1',
        }),
      );
    });

    it.each([
      ['inexistente', null],
      ['já usado', { ...valid, usedAt: new Date() }],
      ['expirado', { ...valid, expiresAt: new Date(Date.now() - 1000) }],
    ])('recusa token %s sem alterar a senha', async (_label, record) => {
      prisma.passwordResetToken.findUnique.mockResolvedValue(record);

      await expect(
        service.resetPassword(token, 'novaSenha123'),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(bcrypt.hash).not.toHaveBeenCalled();
    });
  });
});
