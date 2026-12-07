import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SealMark } from './Seal';

export function Logo({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn('flex w-fit items-center gap-2', className)}>
      <SealMark className="h-7 w-7" />
      <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
        DocChain
      </span>
    </Link>
  );
}
