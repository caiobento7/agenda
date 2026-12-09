import Link from "next/link";
import type { LinhaHorario } from "@/lib/agenda/horario-de-funcionamento";
import { comoChegar, type ContatoLoja, formatarWhatsapp, mapaEmbutido } from "@/lib/contato";
import { IconeInstagram, IconePix, IconeWhatsapp } from "./icones";
import { SimboloMarcai } from "./ui";

function iniciaisDe(nome: string) {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

export function IconeCadeado() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

function IconeLocal() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-4 shrink-0" fill="currentColor">
      <path d="M10 18s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Zm0-7.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

/** Símbolo do Pix no verde do Pix, para marcar o que é pago via Pix. */
export function SeloPix({ texto = "Pix" }: { texto?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-pix-suave px-2.5 py-1 text-xs font-semibold text-pix-forte">
      <IconePix className="size-3.5" />
      {texto}
    </span>
  );
}

const PILULA = "inline-flex min-w-0 items-center gap-2 rounded-full bg-sobre-marca/10 px-3.5 py-2 text-sm font-semibold transition-colors";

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
    <div className="mt-5">
      <ul className="flex flex-wrap gap-2">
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
                className={`${PILULA} hover:bg-sobre-marca/20`}
              >
                {i.icone}
                {i.texto}
              </a>
            )}
          </li>
        ))}
        <li className="min-w-0 lg:hidden">
          <a href="#mapa-loja" className={`${PILULA} max-w-full hover:bg-sobre-marca/20`}>
            <IconeLocal />
            <span className="truncate">
              {contato.endereco}, {contato.bairroCidade.split(",")[0]}
            </span>
          </a>
        </li>
      </ul>
      {contato.exemplo && <p className="mt-2 text-xs font-medium text-sobre-marca/70">Endereço, WhatsApp e Instagram de exemplo.</p>}
    </div>
  );
}

/**
 * O mapa da loja com o endereço embaixo. O cartão inteiro abre a rota no Google Maps. No computador
 * fica no topo; no celular, no fim da página, para não empurrar os serviços para baixo.
 */
export function MapaLoja({ contato }: { contato: ContatoLoja }) {
  return (
    <a
      href={comoChegar(contato)}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-2xl bg-white text-tinta shadow-[0_16px_36px_-16px_rgb(28_18_16/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tinta"
    >
      <iframe
        title={`Mapa: ${contato.endereco}`}
        src={mapaEmbutido(contato)}
        loading="lazy"
        tabIndex={-1}
        className="pointer-events-none block h-36 w-full border-0 sm:h-40"
      />
      <span className="flex items-center gap-3 px-4 py-3 text-sm">
        <span className="text-marca-forte">
          <IconeLocal />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{contato.endereco}</span>
          <span className="block truncate text-apagado">{contato.bairroCidade}</span>
        </span>
        <span className="shrink-0 font-semibold text-marca-forte group-hover:underline">Como chegar</span>
      </span>
    </a>
  );
}

/**
 * Topo das páginas do cliente: uma faixa baixa, de ponta a ponta, com o nome do negócio e, quando
 * tem, como achar e falar com a loja.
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
    <header className="relative overflow-hidden bg-marca text-sobre-marca">
      <span aria-hidden className="absolute -left-32 -top-40 size-[28rem] rounded-full bg-marca-viva/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-[90rem] gap-6 px-4 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-center lg:gap-10">
        <div className="min-w-0">
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href={`/${slug}`}
              aria-label={`Página de ${nome}`}
              className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sobre-marca font-titulo text-lg font-extrabold text-marca sm:size-[4.5rem] sm:text-2xl"
            >
              {iniciaisDe(nome)}
            </Link>
            <div className="min-w-0">
              <h1 className="font-titulo text-3xl font-extrabold leading-none tracking-tight [overflow-wrap:anywhere] sm:text-5xl">{nome}</h1>
              <p className="mt-2 text-sm font-medium text-sobre-marca/80 sm:text-base">{subtitulo}</p>
            </div>
          </div>
          {contato && <Contatos contato={contato} />}
        </div>
        {contato ? (
          <div className="hidden lg:block">
            <MapaLoja contato={contato} />
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sobre-marca/75 lg:justify-self-end">
            <IconeCadeado />
            Agendamento seguro
          </span>
        )}
      </div>
    </header>
  );
}

/** A semana de funcionamento, com o grupo de hoje em destaque. Cada faixa de horas numa linha. */
export function CartaoHorario({ linhas }: { linhas: LinhaHorario[] }) {
  return (
    <section aria-labelledby="titulo-funcionamento" className="rounded-3xl bg-white p-5 ring-1 ring-linha">
      <h2 id="titulo-funcionamento" className="font-titulo text-base font-bold tracking-tight">
        Horário de funcionamento
      </h2>
      <dl className="mt-3 grid gap-1 text-sm">
        {linhas.map((l) => (
          <div key={l.dias} className={`-mx-2 flex justify-between gap-4 rounded-lg px-2 py-1.5 ${l.hoje ? "bg-marca-suave" : ""}`}>
            <dt className="font-semibold">
              {l.dias}
              {l.hoje && <span className="ml-1.5 text-xs font-bold text-marca-forte">hoje</span>}
            </dt>
            <dd className={`text-right tabular-nums ${l.horas ? "" : "text-apagado"}`}>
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
        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs text-apagado ring-1 ring-linha transition hover:text-tinta hover:ring-marca"
      >
        Agendado com
        <SimboloMarcai className="size-4" />
        <span className="font-titulo text-[13px] font-bold tracking-tight text-tinta">marcaí</span>
      </Link>
    </footer>
  );
}
