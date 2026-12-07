import { cn } from '@/lib/utils';

type Tone = 'default' | 'success' | 'warning' | 'danger';

const TONE_VALUE: Record<Tone, string> = {
  default: 'text-foreground',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-destructive',
};

interface StatCardProps {
  label: string;
  value: number | string;
  tone?: Tone;
}

export function StatCard({ label, value, tone = 'default' }: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-md border border-border bg-card p-5',
      )}
    >
      <div className="mb-2 text-[13px] font-medium text-muted-foreground">
        {label}
      </div>
      <div
        className={cn(
          'font-serif text-[34px] font-semibold leading-none tracking-tight',
          TONE_VALUE[tone],
        )}
      >
        {value}
      </div>
    </div>
  );
}
