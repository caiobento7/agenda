import Link from "next/link";
import { SimboloMarcai } from "./ui";

function iniciaisDe(nome: string) {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

function IconeCadeado() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

/** Losango no verde do Pix, para marcar o que é pago via Pix. */
export function SeloPix({ texto = "Pix" }: { texto?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-pix-suave px-2.5 py-1 text-xs font-semibold text-pix-forte">
      <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="currentColor">
        <path d="M8 1.2 14.8 8 8 14.8 1.2 8Z" />
      </svg>
      {texto}
    </span>
  );
}

const SELOS = [
  { texto: "Confirmação na hora", icone: "M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" },
  { texto: "Lembrete por e-mail", icone: "M10 2a5 5 0 0 0-5 5c0 4.5-2 6-2 6h14s-2-1.5-2-6a5 5 0 0 0-5-5Zm-1.7 14a2 2 0 0 0 3.4 0" },
];

/** Topo das páginas do cliente: quem aparece é o negócio, com capa colorida e monograma. */
export function CabecalhoNegocio({ nome, subtitulo, slug }: { nome: string; subtitulo: string; slug: string }) {
  return (
    <header>
      <div className="border-b border-linha bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Link href={`/${slug}`} className="truncate font-titulo text-base font-bold tracking-tight text-tinta">
            {nome}
          </Link>
          <span className="inline-flex items-center gap-1.5 text-sm text-apagado">
            <IconeCadeado />
            Agendamento seguro
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pt-5">
        <div aria-hidden className="faixa-marca relative h-28 overflow-hidden rounded-3xl sm:h-40">
          <span className="absolute -right-10 -top-16 size-56 rounded-full border-[28px] border-white/10" />
          <span className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-white/10" />
        </div>
        <div className="relative -mt-10 flex flex-col gap-3 px-1 sm:-mt-12 sm:flex-row sm:items-start sm:gap-5 sm:px-6">
          <span className="grid size-20 shrink-0 place-items-center rounded-3xl bg-white p-1.5 shadow-lg shadow-marca/15 sm:size-24">
            <span className="faixa-marca grid size-full place-items-center rounded-[1.1rem] font-titulo text-2xl font-extrabold text-sobre-marca sm:text-3xl">
              {iniciaisDe(nome)}
            </span>
          </span>
          <div className="min-w-0 sm:pt-14">
            <h1 className="font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">{nome}</h1>
            <p className="mt-0.5 text-apagado">{subtitulo}</p>
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2 px-1 sm:px-6">
          <li>
            <SeloPix texto="Sinal seguro via Pix" />
          </li>
          {SELOS.map((s) => (
            <li key={s.texto} className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-tinta ring-1 ring-linha">
              <svg aria-hidden viewBox="0 0 20 20" className="size-3.5 text-marca-forte" fill="currentColor">
                <path d={s.icone} />
              </svg>
              {s.texto}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/** Selo da plataforma no rodapé: discreto, e leva quem agendou a conhecer o Marcaí. */
export function SeloMarcai() {
  return (
    <footer className="flex justify-center pb-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs text-apagado ring-1 ring-linha transition hover:text-tinta hover:ring-marca"
      >
        Agendado com
        <SimboloMarcai className="size-4" />
        <span className="font-titulo text-[13px] font-bold tracking-tight text-tinta">marcaí</span>
      </Link>
    </footer>
  );
}
