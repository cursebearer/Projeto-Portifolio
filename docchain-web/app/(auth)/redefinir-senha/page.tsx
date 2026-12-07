'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { toast } from 'sonner';
import { AuthCard } from '@/components/auth/AuthCard';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/ui/password-input';
import { resetPassword } from '@/lib/account';
import { extractErrorMessage } from '@/lib/api';

const noopSubscribe = () => () => {};

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // null no servidor; no navegador, o token da URL ('' quando ausente).
  const token = useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get('token') ?? '',
    () => null,
  );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError('A senha precisa ter pelo menos 8 caracteres.');
      return;
    }
    if (password !== confirm) {
      setError('As senhas não conferem.');
      return;
    }
    setSaving(true);
    try {
      await resetPassword(token ?? '', password);
      toast.success('Senha alterada. Entre com a nova senha.');
      router.replace('/login');
    } catch (err) {
      setError(extractErrorMessage(err, 'Não foi possível redefinir a senha.'));
    } finally {
      setSaving(false);
    }
  };

  if (token === null) return null;

  if (!token) {
    return (
      <AuthCard title="Link inválido" subtitle="Este link de redefinição está incompleto.">
        <p className="text-sm text-muted-foreground">
          Abra o link exatamente como chegou no e-mail ou peça um novo.
        </p>
        <Link
          href="/esqueci-senha"
          className="mt-6 block text-center text-sm font-semibold text-primary hover:underline"
        >
          Pedir um novo link
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Criar nova senha" subtitle="Escolha uma senha com pelo menos 8 caracteres.">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="new-password" className="mb-1.5 block text-[13px]">
            Nova senha
          </Label>
          <PasswordInput
            id="new-password"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="new-password-confirm" className="mb-1.5 block text-[13px]">
            Confirmar nova senha
          </Label>
          <PasswordInput
            id="new-password-confirm"
            autoComplete="new-password"
            minLength={8}
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>
        {error && (
          <div role="alert" className="text-sm text-destructive">
            <p>{error}</p>
            {/expirado|inválido/i.test(error) && (
              <Link href="/esqueci-senha" className="mt-1 inline-block font-semibold underline">
                Pedir um novo link
              </Link>
            )}
          </div>
        )}
        <Button type="submit" disabled={saving} className="mt-3 w-full py-3 text-sm font-semibold">
          {saving ? 'Salvando...' : 'Salvar nova senha'}
        </Button>
      </form>
    </AuthCard>
  );
}
