import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import { toast } from 'sonner';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ResetPasswordPage from './page';

const replace = vi.fn();
const resetPassword = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace }) }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock('@/lib/account', () => ({
  resetPassword: (...a: unknown[]) => resetPassword(...a),
}));

function submit(password: string, confirm: string) {
  fireEvent.change(screen.getByLabelText('Nova senha'), {
    target: { value: password },
  });
  fireEvent.change(screen.getByLabelText('Confirmar nova senha'), {
    target: { value: confirm },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Salvar nova senha' }));
}

describe('ResetPasswordPage', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
    vi.clearAllMocks();
  });

  it('sem token no link, orienta a pedir um novo', async () => {
    window.history.replaceState(null, '', '/redefinir-senha');
    render(<ResetPasswordPage />);
    expect(await screen.findByText('Link inválido')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Pedir um novo link' })).toHaveAttribute(
      'href',
      '/esqueci-senha',
    );
  });

  it('não chama a API quando as senhas não conferem', async () => {
    window.history.replaceState(null, '', '/redefinir-senha?token=abc');
    render(<ResetPasswordPage />);
    await screen.findByText('Criar nova senha');
    submit('novaSenha123', 'outraSenha123');

    expect(screen.getByRole('alert')).toHaveTextContent('As senhas não conferem.');
    expect(resetPassword).not.toHaveBeenCalled();
  });

  it('envia token e senha e volta para o login', async () => {
    window.history.replaceState(null, '', '/redefinir-senha?token=abc');
    resetPassword.mockResolvedValue(undefined);
    render(<ResetPasswordPage />);
    await screen.findByText('Criar nova senha');
    submit('novaSenha123', 'novaSenha123');

    await waitFor(() => expect(replace).toHaveBeenCalledWith('/login'));
    expect(resetPassword).toHaveBeenCalledWith('abc', 'novaSenha123');
    expect(toast.success).toHaveBeenCalled();
  });

  it('com link expirado mostra o erro da API e o atalho para novo link', async () => {
    window.history.replaceState(null, '', '/redefinir-senha?token=abc');
    resetPassword.mockRejectedValue(
      new AxiosError('x', '400', undefined, undefined, {
        status: 400,
        data: {
          message: 'Link de redefinição inválido ou expirado. Solicite um novo.',
        },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() },
      }),
    );
    render(<ResetPasswordPage />);
    await screen.findByText('Criar nova senha');
    submit('novaSenha123', 'novaSenha123');

    expect(await screen.findByRole('alert')).toHaveTextContent('inválido ou expirado');
    expect(screen.getByRole('link', { name: 'Pedir um novo link' })).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});
