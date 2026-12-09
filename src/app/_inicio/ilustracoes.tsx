import { IconePix } from "@/components/icones";
import { Iniciais } from "@/components/ui";

/**
 * Prévias da interface desenhadas em HTML, com valores de exemplo. São decorativas (aria-hidden):
 * o texto ao lado de cada uma diz o que ela mostra. Superfícies neutras; a cor de destaque só no
 * que está selecionado, nas etapas e no botão de pagar.
 */

export function Icone({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

/** Cartão de destaque da página inicial: branco, com borda e a única sombra do site. */
function Moldura({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-card ${className}`}>{children}</div>;
}

/** Linha da tabela de preços, como na página de agendar. */
export function LinhaPreco({ nome, duracao, preco, ativo = false }: { nome: string; duracao: string; preco: string; ativo?: boolean }) {
  return (
    <div className={`flex items-baseline gap-2 rounded-md px-2.5 py-2 text-sm ${ativo ? "bg-accent-soft text-accent ring-[1.5px] ring-accent" : ""}`}>
      <span className="min-w-0 font-medium">{nome}</span>
      <span className={`shrink-0 whitespace-nowrap text-xs ${ativo ? "" : "text-subtle"}`}>{duracao}</span>
      <span aria-hidden className="mx-1 min-w-2 flex-1 translate-y-[-3px] border-b border-dotted border-line-strong" />
      <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums">{preco}</span>
    </div>
  );
}

const HORARIOS = ["08:00", "08:30", "09:30", "10:30", "13:00", "14:00", "15:30", "16:30"];
const ESCOLHIDO = "10:30";

export function PreviaAgendamento() {
  return (
    <div className="mx-auto w-full max-w-md" aria-hidden>
      <Moldura>
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Iniciais nome="Ana Ribeiro" className="size-10 text-sm" />
          <div>
            <p className="font-titulo text-base font-semibold leading-tight tracking-[-0.02em]">Dra. Ana Ribeiro</p>
            <p className="text-xs text-subtle">Nutricionista · Botafogo, Rio de Janeiro</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1.5 px-5 pt-4 text-[11px] text-subtle">
          {["Consulta", "Dia", "Horário", "Dados"].map((etapa, i) => (
            <span key={etapa} className={`grid gap-1.5 ${i === 2 ? "font-semibold text-ink" : ""}`}>
              <span className={`h-[3px] rounded-full ${i <= 2 ? "bg-accent" : "bg-line-soft"}`} />
              {etapa}
            </span>
          ))}
        </div>
        <div className="grid gap-4 p-5">
          <div className="grid gap-1">
            <LinhaPreco nome="Primeira consulta" duracao="50 min" preco="R$ 200,00" />
            <LinhaPreco nome="Retorno" duracao="30 min" preco="R$ 120,00" ativo />
            <LinhaPreco nome="Sessão" duracao="50 min" preco="R$ 150,00" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Terça, 15 de dezembro</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {HORARIOS.map((h) => (
                <span
                  key={h}
                  className={`rounded-md border py-1.5 text-center text-xs font-medium tabular-nums ${
                    h === ESCOLHIDO ? "border-accent bg-accent-soft font-semibold text-accent ring-[0.5px] ring-accent" : "border-line"
                  }`}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <p className="flex items-center justify-center gap-2 rounded-lg bg-accent py-3 text-center text-sm font-medium text-on-accent">
              <IconePix className="size-4" />
              Reservar e pagar sinal de R$ 40,00
            </p>
            <p className="text-center text-xs text-subtle">O sinal é descontado do valor da consulta.</p>
          </div>
        </div>
      </Moldura>
    </div>
  );
}

const INDICADORES = [
  { rotulo: "Hoje", valor: "6", detalhe: "consultas" },
  { rotulo: "Próximos 7 dias", valor: "23", detalhe: "reservas na agenda" },
  { rotulo: "Sinais recebidos", valor: "R$ 280", detalhe: "em 7 confirmadas" },
  { rotulo: "No atendimento", valor: "R$ 760", detalhe: "a receber" },
];

const CONSULTAS = [
  { hora: "09:00", nome: "Mariana C.", consulta: "Primeira consulta", status: "Confirmada" },
  { hora: "10:00", nome: "Paulo R.", consulta: "Retorno", status: "Confirmada" },
  { hora: "11:00", nome: "Júlia F.", consulta: "Sessão", status: "Aguardando Pix" },
];

export function PreviaPainel({ compacta = false }: { compacta?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-lg" aria-hidden>
      <Moldura className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-titulo text-lg font-semibold tracking-[-0.02em]">Agenda</p>
            <p className="text-xs text-subtle">segunda-feira, 8 de dezembro</p>
          </div>
          <span className="pilula border border-line-input text-muted">Consultório Exemplo</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {INDICADORES.map((i) => (
            <div key={i.rotulo} className="rounded-xl border border-line p-3">
              <p className="text-[11px] text-subtle">{i.rotulo}</p>
              <p className="mt-0.5 font-titulo text-lg font-semibold tabular-nums">{i.valor}</p>
              <p className="text-[11px] text-subtle">{i.detalhe}</p>
            </div>
          ))}
        </div>
        {!compacta && (
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px]">
            {["hoje", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d, i) => (
              <span key={d} className={`rounded-md py-1.5 ${i === 0 ? "bg-ink font-semibold text-white" : "bg-surface-subtle text-muted"}`}>
                {d}
              </span>
            ))}
          </div>
        )}
        <ul className="mt-3 flex flex-col divide-y divide-line-soft rounded-xl border border-line">
          {CONSULTAS.map((c) => (
            <li key={c.hora} className="flex items-center gap-3 px-3 py-2.5 text-sm">
              <span className="text-xs font-semibold tabular-nums">{c.hora}</span>
              <span className="min-w-0 flex-1 truncate">
                {c.nome} <span className="text-subtle">· {c.consulta}</span>
              </span>
              <span
                className={`pilula px-2 py-0.5 text-[10px] ${c.status === "Confirmada" ? "bg-success-bg text-success-fg" : "bg-warning-bg text-warning-fg"}`}
              >
                {c.status}
              </span>
            </li>
          ))}
        </ul>
      </Moldura>
    </div>
  );
}

/** Mensagens de exemplo: do paciente (claras, à direita) e da IA (escuras, à esquerda). */
const CONVERSA = [
  { de: "paciente", texto: "Oi! Tem horário para retorno amanhã?" },
  { de: "ia", texto: "Tenho sim. Amanhã estão livres 9:00, 10:30 e 15:30. Qual fica melhor?" },
  { de: "paciente", texto: "10:30" },
  { de: "ia", texto: "Fechado! Para segurar o horário, o sinal é de R$ 40,00." },
] as const;

/** A conversa fica sobre a faixa escura: cartão em dark-surface, com todos os textos acima de 4.5:1. */
export function ConversaIA() {
  return (
    <div className="mx-auto w-full max-w-md" aria-hidden>
      <div className="flex flex-col gap-2.5 rounded-[20px] border border-dark-line bg-dark-surface p-5 text-sm text-dark-text">
        <div className="flex flex-col border-b border-dark-line pb-3 leading-snug">
          <span className="font-semibold">Consultório Exemplo</span>
          <span className="text-xs text-[#a8a29e]">respondido pela Marcaí IA</span>
        </div>
        {CONVERSA.map((m) => (
          <p
            key={m.texto}
            className={`max-w-[80%] rounded-[14px] px-3.5 py-2.5 leading-snug ${
              m.de === "paciente" ? "self-end bg-dark-text text-ink" : "self-start bg-dark-line text-dark-text"
            }`}
          >
            {m.texto}
          </p>
        ))}
        <p className="flex items-center gap-2 self-start rounded-[14px] bg-dark-line px-3.5 py-2.5 font-medium">
          <IconePix className="size-4" /> Pix copia e cola
        </p>
        <p className="self-center rounded-full border border-[#57534e] px-3 py-1 text-[13px] text-dark-muted">Reserva confirmada: amanhã, 10:30</p>
      </div>
    </div>
  );
}
