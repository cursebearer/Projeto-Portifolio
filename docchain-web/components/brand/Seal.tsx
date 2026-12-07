import { cn } from '@/lib/utils';

interface SealProps {
  className?: string;
  /** Texto que corre na borda do selo. */
  label?: string;
  /** Texto no centro (ex.: a data). */
  center?: string;
}

/** Selo de "carimbo" usado como marca visual do DocChain. Decorativo. */
export function Seal({
  className,
  label = 'DOCCHAIN · REGISTRO AUTENTICADO · BLOCKCHAIN · ',
  center,
}: SealProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn('text-primary', className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path id="seal-ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text
        fill="currentColor"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans), sans-serif"
      >
        <textPath href="#seal-ring" textLength="448" lengthAdjust="spacing">
          {label}
        </textPath>
      </text>
      {center ? (
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fill="currentColor"
          fontSize="17"
          letterSpacing="0.5"
          fontWeight="700"
          fontFamily="var(--font-serif), serif"
        >
          {center}
        </text>
      ) : (
        <path
          d="M76 102 l16 16 l32 -36"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/** Versão pequena do selo para o logotipo (sem texto na borda). */
export function SealMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn('text-primary', className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path
        d="M11.5 16.5 l3 3 l6 -7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
