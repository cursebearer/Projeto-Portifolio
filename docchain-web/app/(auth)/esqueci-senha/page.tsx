'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AxiosError } from 'axios';
import { MailCheck } from 'lucide-react';
import { AuthCard } from '@/components/auth/AuthCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { requestPasswordReset } from '@/lib/account';
import { extractErrorMessage } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (err) {
      const status = err instanceof AxiosError ? err.response?.status : null;
      setError(
        status === 429
          ? 'Muitos pedidos seguidos. Aguarde um minuto e tente de novo.'
          : extractErrorMessage(err, 'Não foi possível enviar o pedido.'),
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <AuthCard title="Confira seu e-mail" subtitle="Pedido de redefinição recebido">
        <div
          className="flex gap-3 rounded-md border border-border bg-secondary/40 p-4 text-sm"
          role="status"
        >
          <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-foreground">
            Se houver uma conta com <strong>{email.trim()}</strong>, você vai receber um link para
            criar uma nova senha. O link vale por 30 minutos. Confira também a caixa de spam.
          </p>
        </div>
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Voltar para o login
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Esqueci minha senha"
      subtitle="Informe o e-mail da sua conta e enviaremos um link para criar uma nova senha."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email" className="mb-1.5 block text-[13px]">
            E-mail
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="voce@exemplo.com"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby={error ? 'forgot-error' : undefined}
          />
        </div>
        {error && (
          <p id="forgot-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" disabled={sending} className="mt-3 w-full py-3 text-sm font-semibold">
          {sending ? 'Enviando...' : 'Enviar link'}
        </Button>
      </form>
      <div className="mt-6 text-center text-sm text-muted-foreground">
        Lembrou a senha?{' '}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Entrar
        </Link>
      </div>
    </AuthCard>
  );
}
