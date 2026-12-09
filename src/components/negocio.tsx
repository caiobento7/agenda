import Link from "next/link";
import type { LinhaHorario } from "@/lib/agenda/horario-de-funcionamento";
import { comoChegar, type ContatoLoja, formatarWhatsapp } from "@/lib/contato";
import { IconeInstagram, IconePix, IconeWhatsapp } from "./icones";
import { MarcaMarcai } from "./marca";
import { Iniciais } from "./ui";

export function IconeCadeado() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function IconeLocal({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M10 17.5s5.5-4.9 5.5-9.2a5.5 5.5 0 1 0-11 0c0 4.3 5.5 9.2 5.5 9.2Z" />
      <circle cx="10" cy="8.3" r="2" />
    </svg>
  );
}

/** Marca o que é pago via Pix: texto curto na cor de destaque, sem fundo cheio. */
export function SeloPix({ texto = "Pix" }: { texto?: string }) {
  return (
    <span className="pilula bg-accent-soft text-accent">
      <IconePix className="size-3.5" />
      {texto}
    </span>
  );
}

const PILULA =
  "inline-flex min-h-11 min-w-0 items-center gap-2 rounded-full sm:min-h-9 border border-line-input bg-white px-3 py-1.5 text-[13px] text-muted transition-colors";

/** WhatsApp e Instagram da loja. Com dados de exemplo, aparecem iguais mas não levam a lugar nenhum. */
function Contatos({ contato }: { contato: ContatoLoja }) {
  const itens = [
    {
      chave: "whatsapp",
      icone: <IconeWhatsapp />,
      texto: formatarWhatsapp(contato.whatsapp),
      href: `https://wa.me/${contato.whatsapp}`,
      rotulo: "WhatsApp",
    },
    {
      chave: "instagram",
      icone: <IconeInstagram />,
      texto: `@${contato.instagram}`,
      href: `https://instagram.com/${contato.instagram}`,
      rotulo: "Instagram",
    },
  ];
  return (
    <div className="mt-4">
      <ul className="flex flex-wrap gap-1.5">
        {itens.map((i) => (
          <li key={i.chave}>
            {contato.exemplo ? (
              <span className={PILULA} title={`${i.rotulo} de exemplo`}>
                {i.icone}
                {i.texto}
              </span>
            ) : (
              <a
                href={i.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${i.rotulo}: ${i.texto}`}
                className={`${PILULA} hover:border-line-strong hover:text-ink`}
              >
                {i.icone}
                {i.texto}
              </a>
            )}
          </li>
        ))}
        <li className="min-w-0 lg:hidden">
          <a href="#mapa-loja" className={`${PILULA} max-w-full hover:border-line-strong hover:text-ink`}>
            <IconeLocal />
            <span className="truncate">
              {contato.endereco} · {contato.bairroCidade.split(",")[0]}
            </span>
          </a>
        </li>
      </ul>
      {contato.exemplo && <p className="mt-2 text-xs text-subtle">Endereço, WhatsApp e Instagram de exemplo.</p>}
    </div>
  );
}

/**
 * Endereço do consultório num cartão compacto. O cartão inteiro abre a rota no Google Maps; sem mapa
 * embutido, para não depender de um iframe de terceiro que pode não carregar.
 */
export function MapaLoja({ contato }: { contato: ContatoLoja }) {
  return (
    <a
      href={comoChegar(contato)}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-xl border border-line bg-white text-ink transition hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <span className="flex min-h-14 items-center gap-3 px-4 py-3 text-sm">
        <span className="text-subtle">
          <IconeLocal />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{contato.endereco}</span>
          <span className="block truncate text-[13px] text-subtle">{contato.bairroCidade}</span>
        </span>
        <span className="shrink-0 text-[13px] font-medium text-ink underline-offset-2 group-hover:underline">Como chegar</span>
      </span>
    </a>
  );
}

/**
 * Topo das páginas do paciente: faixa branca de ponta a ponta, com borda embaixo, o nome do negócio
 * e, quando tem, como achar e falar com o consultório.
 */
export function CabecalhoNegocio({
  nome,
  subtitulo,
  slug,
  contato,
}: {
  nome: string;
  subtitulo: string;
  slug: string;
  contato?: ContatoLoja | null;
}) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-[90rem] gap-6 px-5 py-6 sm:px-8 sm:py-7 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-10">
        <div className="min-w-0">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href={`/${slug}`}
              aria-label={`Página de ${nome}`}
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Iniciais nome={nome} className="size-12 text-base sm:size-14 sm:text-lg" />
            </Link>
            <div className="min-w-0">
              <h1 className="font-titulo text-xl font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-3xl">{nome}</h1>
              <p className="mt-1 text-sm text-muted">{subtitulo}</p>
            </div>
          </div>
          {contato && <Contatos contato={contato} />}
        </div>
        {contato ? (
          <div className="hidden lg:block">
            <MapaLoja contato={contato} />
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm text-subtle lg:justify-self-end">
            <IconeCadeado />
            Agendamento seguro
          </span>
        )}
      </div>
    </header>
  );
}

/** A semana de funcionamento, com o grupo de hoje marcado. Cada faixa de horas numa linha. */
export function CartaoHorario({ linhas }: { linhas: LinhaHorario[] }) {
  return (
    <section aria-labelledby="titulo-funcionamento" className="rounded-xl border border-line bg-white p-4 sm:p-5">
      <h2 id="titulo-funcionamento" className="text-[15px] font-semibold">
        Horário de atendimento
      </h2>
      <dl className="mt-2 text-sm">
        {linhas.map((l) => (
          <div key={l.dias} className="flex justify-between gap-4 border-t border-line-soft py-2.5 first:border-t-0">
            <dt className={l.hoje ? "font-semibold" : ""}>
              {l.dias}
              {l.hoje && <span className="ml-1.5 text-xs font-medium text-accent">hoje</span>}
            </dt>
            <dd className={`text-right tabular-nums ${l.horas ? "text-muted" : "text-subtle"}`}>
              {l.horas
                ? l.horas.split(" e ").map((faixa) => (
                    <span key={faixa} className="block">
                      {faixa}
                    </span>
                  ))
                : "Fechado"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Selo da plataforma no rodapé: discreto, e leva quem agendou a conhecer o Marcaí. */
export function SeloMarcai() {
  return (
    <footer className="flex justify-center pb-10">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs text-subtle transition hover:border-line-strong hover:text-ink"
      >
        Agendado com
        <span className="sr-only">Marcaí</span>
        <MarcaMarcai className="h-[26px] text-ink" />
      </Link>
    </footer>
  );
}
