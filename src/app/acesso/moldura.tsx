import { Iniciais, Logo } from "@/components/ui";

const vantagens = [
  "Página de agendamento pronta para mandar no WhatsApp",
  "Sinal via Pix: o paciente que paga, aparece",
  "Lembrete automático um dia antes",
];

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Cartõezinhos ilustrando o produto no lado de apresentação da tela de acesso. */
function Ilustracao() {
  return (
    <div className="relative mt-12 grid max-w-sm gap-3" aria-hidden>
      <div className="rounded-2xl border border-line bg-white p-4 shadow-card">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Primeira consulta</p>
          <span className="pilula bg-success-bg text-success-fg">Confirmada</span>
        </div>
        <p className="mt-1 text-xs text-subtle">Quinta, 10 de dezembro · 10:30</p>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["09:00", "09:45", "10:30", "11:15"].map((h) => (
            <span
              key={h}
              className={`rounded-md border py-1 text-center text-[11px] font-medium tabular-nums ${
                h === "10:30" ? "border-accent bg-accent-soft text-accent ring-[0.5px] ring-accent" : "border-line text-muted"
              }`}
            >
              {h}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
        <Iniciais nome="Beatriz Lima" className="size-9 text-xs" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">Beatriz Lima</p>
          <p className="text-xs text-subtle">Retorno · amanhã, 15:00</p>
        </div>
        <p className="text-sm font-semibold text-accent tabular-nums">R$ 60,00</p>
      </div>
    </div>
  );
}

/** Tela de entrar / criar conta: lado de apresentação do produto e o formulário ao lado. */
export function MolduraAcesso({ titulo, subtitulo, children }: { titulo: string; subtitulo: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <aside className="hidden border-r border-line bg-surface-muted p-12 text-ink lg:flex lg:flex-col">
        <Logo />
        <div className="my-auto max-w-lg">
          <h2 className="font-titulo text-4xl font-semibold leading-[1.08] tracking-[-0.035em] xl:text-[2.75rem]">Agenda cheia, sem paciente que falta.</h2>
          <ul className="mt-7 grid gap-3 text-[15px] text-muted">
            {vantagens.map((v) => (
              <li key={v} className="flex gap-2.5">
                <Check />
                {v}
              </li>
            ))}
          </ul>
          <Ilustracao />
        </div>
        <p className="text-sm text-subtle">Feito para psicólogos, nutricionistas e consultórios.</p>
      </aside>

      <section className="flex flex-col bg-page px-5 py-8 sm:px-10">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto my-auto w-full max-w-sm py-10">
          <h1 className="font-titulo text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{titulo}</h1>
          <p className="mb-7 mt-2 text-muted">{subtitulo}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
