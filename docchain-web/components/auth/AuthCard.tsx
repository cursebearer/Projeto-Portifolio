import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils';

interface AuthCardProps {
  title: string;
  subtitle: string;
  width?: string;
  children: React.ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  width = 'max-w-[420px]',
  children,
}: AuthCardProps) {
  return (
    <div
      className={cn(
        'w-full rounded-md border border-border bg-card p-6 shadow-sm sm:p-10',
        width,
      )}
    >
      <Logo className="mb-8" />
      <h1 className="mb-1.5 text-[30px] font-semibold leading-tight text-foreground">
        {title}
      </h1>
      <p className="mb-7 text-sm text-muted-foreground">{subtitle}</p>
      {children}
    </div>
  );
}
