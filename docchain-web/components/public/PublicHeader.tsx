import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/button';

export function PublicHeader() {
  return (
    <header className="px-4 py-5 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/verify">Verificar documento</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Entrar</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register">Criar conta</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
