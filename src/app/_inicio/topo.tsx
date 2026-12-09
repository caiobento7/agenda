import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";
import { Carrossel } from "./carrossel";
import { ConversaIA, PreviaAgendamento, PreviaPainel } from "./ilustracoes";

const LINKS = [
  { href: "#segmentos", texto: "Para quem é" },
  { href: "#gestao", texto: "Gestão" },
  { href: "#recursos", texto: "Recursos" },
  { href: "#ia", texto: "Marcaí IA" },
];

export function Navegacao() {
  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Logo />
        <div className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-ink">
              {l.texto}
            </a>
          ))}
          <Link href={`/${DEMO.slug}`} className="transition hover:text-ink">
            Exemplo
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink transition hover:bg-surface-subtle">
            Entrar
          </Link>
          <Link href="/cadastro" className="botao">
            Criar agenda
          </Link>
        </div>
      </div>
    </nav>
  );
}

const botaoEscuro = "botao min-h-12 px-6 text-base";
const botaoContorno = "botao-secundario min-h-12 px-6 text-base";

type PropsSlide = { titulo: string; texto: string; acoes: ReactNode; ilustracao: ReactNode; sobre?: string };

function SlideTopo({ titulo, texto, acoes, ilustracao, sobre }: PropsSlide) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
      <div>
        {sobre && <p className="mb-5 text-sm font-medium text-muted">{sobre}</p>}
        <h2 className="max-w-2xl font-titulo text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl xl:text-[58px]">
          {titulo}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{texto}</p>
        <div className="mt-8 flex flex-wrap gap-3">{acoes}</div>
      </div>
      {ilustracao}
    </div>
  );
}

const SLIDES = [
  {
    id: "agenda",
    aba: "Agenda online",
    conteudo: (
      <SlideTopo
        sobre="Nutrição, psicologia, fisioterapia e fono"
        titulo="Agenda cheia e paciente que aparece."
        texto="Sua página de agendamento online: o paciente escolhe a consulta e o horário, paga o sinal via Pix e recebe a confirmação. Você só abre o painel para ver o dia."
        acoes={
          <>
            <Link href="/cadastro" className={botaoEscuro}>
              Criar minha agenda
            </Link>
            <Link href={`/${DEMO.slug}`} className={botaoContorno}>
              Ver página de exemplo
            </Link>
          </>
        }
        ilustracao={<PreviaAgendamento />}
      />
    ),
  },
  {
    id: "gestao",
    aba: "Gestão do dia",
    conteudo: (
      <SlideTopo
        titulo="O seu dia inteiro em uma tela."
        texto="Quem vem hoje, quanto já entrou de sinal e o que ainda falta receber no consultório. Toque em um dia da semana e veja só ele."
        acoes={
          <>
            <a href="#gestao" className={botaoEscuro}>
              Conhecer o painel
            </a>
            <Link href="/entrar" className={botaoContorno}>
              Entrar na demonstração
            </Link>
          </>
        }
        ilustracao={<PreviaPainel />}
      />
    ),
  },
  {
    id: "ia",
    aba: "Marcaí IA",
    selo: "Em breve",
    conteudo: (
      <SlideTopo
        titulo="Seu WhatsApp agendando enquanto você atende."
        texto="A Marcaí IA vai responder seus pacientes com os horários livres de verdade e mandar o Pix do sinal na própria conversa. Ela ainda está em construção."
        acoes={
          <a href="#ia" className={botaoEscuro}>
            Ver como vai funcionar
          </a>
        }
        ilustracao={<ConversaIA />}
      />
    ),
  },
];

export function Topo() {
  return (
    <header className="border-b border-line bg-page text-ink">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:pt-16 lg:pb-12">
        <h1 className="sr-only">Marcaí: agenda online com sinal via Pix</h1>
        <Carrossel slides={SLIDES} />
      </div>
    </header>
  );
}
