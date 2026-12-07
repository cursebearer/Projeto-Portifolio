import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditAction } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { createHash, randomBytes } from 'crypto';
import { AuditLogService } from '../audit/audit-log.service';
import { MailerService } from '../mailer/mailer.service';
import { PrismaService } from '../prisma/prisma.service';

const BCRYPT_ROUNDS = 12;
export const RESET_TOKEN_TTL_MINUTES = 30;
const INVALID_TOKEN_MESSAGE =
  'Link de redefinição inválido ou expirado. Solicite um novo.';

@Injectable()
export class PasswordResetService {
  private readonly logger = new Logger(PasswordResetService.name);
  private readonly appBaseUrl: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly mailer: MailerService,
    private readonly audit: AuditLogService,
    config: ConfigService,
  ) {
    this.appBaseUrl = (
      config.get<string>('APP_BASE_URL') ?? 'http://localhost:3001'
    ).replace(/\/+$/, '');
  }

  /**
   * Sempre conclui sem erro, exista ou não a conta: a resposta da API é a
   * mesma nos dois casos para não revelar quais e-mails estão cadastrados.
   */
  async requestReset(email: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      return;
    }

    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(
      Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000,
    );

    // Um link novo invalida os anteriores ainda não usados.
    await this.prisma.passwordResetToken.deleteMany({
      where: { userId: user.id, usedAt: null },
    });
    await this.prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash: this.hash(token), expiresAt },
    });

    const link = `${this.appBaseUrl}/redefinir-senha?token=${token}`;
    try {
      await this.mailer.send({
        to: user.email,
        subject: 'DocChain — Redefinição de senha',
        text: this.buildEmailText(user.name, link),
      });
    } catch (err) {
      // Falha de SMTP não muda a resposta (evita enumeração de contas).
      this.logger.error(
        `Falha ao enviar e-mail de redefinição: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }

    await this.audit.log({
      action: AuditAction.PASSWORD_RESET_REQUEST,
      userId: user.id,
      resourceType: 'User',
      resourceId: user.id,
    });
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const record = await this.prisma.passwordResetToken.findUnique({
      where: { tokenHash: this.hash(token) },
    });
    if (!record || record.usedAt || record.expiresAt.getTime() < Date.now()) {
      throw new BadRequestException(INVALID_TOKEN_MESSAGE);
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      this.prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.passwordResetToken.deleteMany({
        where: { userId: record.userId, usedAt: null },
      }),
    ]);

    await this.audit.log({
      action: AuditAction.PASSWORD_RESET,
      userId: record.userId,
      resourceType: 'User',
      resourceId: record.userId,
    });
  }

  private hash(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private buildEmailText(name: string | null, link: string): string {
    return [
      `Olá${name ? `, ${name}` : ''}.`,
      '',
      'Recebemos um pedido para redefinir a senha da sua conta no DocChain.',
      `Para criar uma nova senha, acesse o link abaixo (válido por ${RESET_TOKEN_TTL_MINUTES} minutos):`,
      '',
      link,
      '',
      'Se você não fez esse pedido, ignore este e-mail: sua senha continua a mesma.',
      '',
      'DocChain',
    ].join('\n');
  }
}
