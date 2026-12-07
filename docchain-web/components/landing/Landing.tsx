import Link from 'next/link';
import { ArrowRight, ScanSearch } from 'lucide-react';
import { Seal } from '@/components/brand/Seal';
import { PublicFooter } from '@/components/public/PublicFooter';
import { PublicHeader } from '@/components/public/PublicHeader';
import { Button } from '@/components/ui/button';

const STEPS = [
  {
    title: 'Envie o documento',
    text: 'Contrato, nota fiscal, laudo, imagem — qualquer arquivo de até 50 MB.',
  },
  {
    title: 'Impressão digital e cofre',
    text: 'Geramos a impressão digital do arquivo (SHA-256) e guardamos o original trancado com criptografia AES-256.',
  },
  {
    title: 'Registro na blockchain',
    text: 'A impressão digital é gravada na blockchain, onde não pode ser apagada nem alterada. Você recebe o link da transação.',
  },
];

const FEATURES = [
  {
    title: 'Prova de integridade',
    text: 'Se uma única vírgula do documento mudar, a impressão digital muda e a verificação acusa.',
  },
  {
    title: 'Arquivos cifrados',
    text: 'O documento fica armazenado com AES-256-GCM. Sem a chave, o arquivo é ilegível.',
  },
  {
    title: 'Privacidade (LGPD)',
    text: 'Na blockchain vai só a impressão digital — nunca o conteúdo, seu nome ou seu e-mail.',
  },
  {
    title: 'Comprovante para compartilhar',
    text: 'Envie o documento por e-mail com um comprovante em PDF e QR code. Quem recebe confere a autenticidade sozinho.',
  },
];

const SAMPLE_HASH = '9414f2c44b39f2fa0a5cc31417880833dea0012c735273dbfb05cf205a263464';

/** Ilustração do hero: uma "certidão" com o carimbo do DocChain. */
function Certificate() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="rotate-[-1.5deg] rounded-sm border border-border bg-card p-7 shadow-[0_1px_0_hsl(var(--border)),0_18px_40px_-24px_hsl(30_20%_20%/0.35)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Certidão de registro
        </p>
        <p className="mt-3 font-serif text-2xl text-foreground">contrato-locacao.pdf</p>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-dashed border-border pb-2">
            <dt className="text-muted-foreground">Registrado em</dt>
            <dd className="font-medium text-foreground">03/12/2026 · 14:32</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-dashed border-border pb-2">
            <dt className="text-muted-foreground">Rede</dt>
            <dd className="font-medium text-foreground">Ethereum Sepolia</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Impressão digital (SHA-256)</dt>
            <dd className="mt-1 max-w-[75%] break-all font-mono text-xs leading-relaxed text-foreground">
              {SAMPLE_HASH}
            </dd>
          </div>
        </dl>
        <div className="mt-6 space-y-2">
          <div className="h-2 w-11/12 rounded-full bg-secondary" />
          <div className="h-2 w-9/12 rounded-full bg-secondary" />
        </div>
      </div>
      <Seal
        center="AUTÊNTICO"
        className="absolute -bottom-14 -right-3 h-32 w-32 rotate-[-14deg] opacity-90 sm:-right-10 sm:h-40 sm:w-40"
      />
    </div>
  );
}

export function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex-1">
        <section className="px-4 pb-24 pt-10 sm:px-6 lg:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Registro documental com prova em blockchain
              </p>
              <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] text-foreground sm:text-6xl">
                Prove que seu documento é o original.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                O DocChain registra a impressão digital dos seus documentos em uma blockchain
                pública. Qualquer pessoa pode conferir, a qualquer momento, que o arquivo não foi
                alterado — sem cartório, sem certificado digital e sem precisar de conta.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">
                    Criar conta grátis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/verify">
                    <ScanSearch className="h-4 w-4" />
                    Verificar um documento
                  </Link>
                </Button>
              </div>
            </div>
            <Certificate />
          </div>
        </section>

        <section
          className="border-y border-border bg-card px-4 py-20 sm:px-6"
          aria-labelledby="como-funciona"
        >
          <div className="mx-auto max-w-6xl">
            <h2 id="como-funciona" className="text-3xl font-semibold text-foreground sm:text-4xl">
              Como funciona
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {STEPS.map((step, i) => (
                <li key={step.title} className="border-t border-foreground pt-5">
                  <span className="font-serif text-5xl font-semibold text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6" aria-labelledby="verificacao">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div>
              <h2 id="verificacao" className="text-3xl font-semibold text-foreground sm:text-4xl">
                Qualquer pessoa confere. Sem conta.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Recebeu um documento registrado no DocChain? Arraste o arquivo na página de
                verificação: a impressão digital é calculada no seu próprio navegador — o arquivo
                não é enviado — e comparada com o registro na blockchain.
              </p>
              <Button asChild variant="outline" className="mt-7">
                <Link href="/verify">
                  Abrir verificação pública
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 rounded-md border border-success/40 bg-success/5 p-6">
              <Seal className="hidden h-24 w-24 shrink-0 text-success sm:block" />
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold text-success">Documento Autêntico</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  A impressão digital do arquivo coincide com a registrada na blockchain Sepolia.
                </p>
                <code className="mt-3 block break-all font-mono text-xs text-muted-foreground">
                  0x{SAMPLE_HASH}
                </code>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border px-4 py-20 sm:px-6" aria-labelledby="seguranca">
          <div className="mx-auto max-w-6xl">
            <h2 id="seguranca" className="text-3xl font-semibold text-foreground sm:text-4xl">
              Segurança e transparência
            </h2>
            <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <dt className="text-lg font-semibold text-foreground">{f.title}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-foreground px-4 py-20 text-background sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">Comece agora</h2>
              <p className="mt-3 max-w-xl text-background/75">
                Crie sua conta e registre seu primeiro documento em menos de um minuto.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/register">Criar conta grátis</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background"
              >
                <Link href="/verify">Verificar um documento</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
