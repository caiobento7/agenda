import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";
import { Carrossel } from "./carrossel";
import { SEGMENTOS } from "./conteudo";
import { ConversaIA, PreviaAgendamento, PreviaPainel } from "./ilustracoes";

const LINKS = [
  { href: "#segmentos", texto: "Para quem é" },
  { href: "#gestao", texto: "Gestão" },
  { href: "#recursos", texto: "Recursos" },
  { href: "#ia", texto: "Marcaí IA" },
];

export function Navegacao() {
  return (
    <nav className="sticky top-0 z-30 border-b border-linha/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Logo />
        <div className="hidden items-center gap-7 text-sm font-medium text-apagado lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-tinta">
              {l.texto}
            </a>
          ))}
          <Link href={`/${DEMO.slug}`} className="transition hover:text-tinta">
            Exemplo
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="rounded-xl px-3 py-2 text-sm font-semibold text-tinta transition hover:bg-fundo">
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

const botaoEscuro = "rounded-xl bg-tinta px-6 py-3.5 font-semibold text-white shadow-lg shadow-tinta/25 transition hover:-translate-y-0.5";
const botaoContorno = "rounded-xl px-6 py-3.5 font-semibold text-tinta ring-2 ring-tinta transition hover:bg-tinta hover:text-white";

function SlideTopo({ titulo, texto, acoes, ilustracao }: { titulo: string; texto: string; acoes: ReactNode; ilustracao: ReactNode }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
      <div>
        <h2 className="max-w-2xl font-titulo text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">{titulo}</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-tinta/80">{texto}</p>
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
        titulo="Agenda cheia e cliente que aparece."
        texto="Sua página de agendamento online: o cliente escolhe o serviço e o horário, paga o sinal via Pix e recebe a confirmação. Você só abre o painel para ver o dia."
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
        texto="Quem vem hoje, quanto já entrou de sinal e o que ainda falta receber no balcão. Toque em um dia da semana e veja só ele."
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
        texto="A Marcaí IA vai responder seus clientes com os horários livres de verdade e mandar o Pix do sinal na própria conversa. Ela ainda está em construção."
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
    <header className="bg-marca text-tinta">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:pt-16 lg:pb-12">
        <h1 className="sr-only">Marcaí: agenda online com sinal via Pix</h1>
        <Carrossel slides={SLIDES} />
      </div>
      <div className="border-t border-tinta/10 bg-tinta text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-2 px-5 py-4 text-sm">
          <span className="mr-2 text-white/70">Agenda online para</span>
          {SEGMENTOS.map((s) => (
            <a
              key={s.nome}
              href="#segmentos"
              className="rounded-full px-3 py-1 font-semibold ring-1 ring-white/20 transition hover:bg-white hover:text-tinta"
            >
              {s.nome}
            </a>
          ))}
          <span className="text-white/70">e muito mais.</span>
        </div>
      </div>
    </header>
  );
}
