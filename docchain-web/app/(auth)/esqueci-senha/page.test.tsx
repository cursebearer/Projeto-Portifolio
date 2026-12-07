import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ForgotPasswordPage from './page';

const requestPasswordReset = vi.fn();
vi.mock('@/lib/account', () => ({
  requestPasswordReset: (...a: unknown[]) => requestPasswordReset(...a),
}));

function fill(email: string) {
  fireEvent.change(screen.getByLabelText('E-mail'), {
    target: { value: email },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar link' }));
}

describe('ForgotPasswordPage', () => {
  afterEach(() => vi.clearAllMocks());

  it('envia o e-mail sem espaços e mostra a mesma confirmação neutra', async () => {
    requestPasswordReset.mockResolvedValue(undefined);
    render(<ForgotPasswordPage />);
    fill('  rafa@example.com ');

    await screen.findByText('Confira seu e-mail');
    expect(requestPasswordReset).toHaveBeenCalledWith('rafa@example.com');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Se houver uma conta com rafa@example.com',
    );
  });

  it('avisa quando bate no limite de pedidos', async () => {
    requestPasswordReset.mockRejectedValue(
      new AxiosError('x', '429', undefined, undefined, {
        status: 429,
        data: {},
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() },
      }),
    );
    render(<ForgotPasswordPage />);
    fill('rafa@example.com');

    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('Muitos pedidos seguidos'),
    );
    expect(screen.queryByText('Confira seu e-mail')).toBeNull();
  });
});
