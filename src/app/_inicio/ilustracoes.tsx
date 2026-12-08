import { IconePix, IconeWhatsapp } from "@/components/icones";
import { ICONES } from "./conteudo";

/**
 * Prévias da interface desenhadas em HTML, com valores de exemplo. São decorativas (aria-hidden):
 * o texto ao lado de cada uma diz o que ela mostra.
 */

export function Icone({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

function Moldura({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-[1.75rem] bg-white shadow-2xl shadow-tinta/25 ring-1 ring-tinta/10 ${className}`}>{children}</div>;
}

/** Linha da tabela de preços, igual à da página de agendar. */
export function LinhaPreco({ nome, duracao, preco, ativo = false }: { nome: string; duracao: string; preco: string; ativo?: boolean }) {
  return (
    <div className={`flex items-baseline gap-2 rounded-xl px-2.5 py-2 text-sm ${ativo ? "bg-marca-suave" : ""}`}>
      <span className="font-semibold">{nome}</span>
      <span className="text-xs text-apagado">{duracao}</span>
      <span aria-hidden className="mx-1 flex-1 translate-y-[-3px] border-b-2 border-dotted border-linha" />
      <span className="font-bold tabular-nums">{preco}</span>
    </div>
  );
}

export function PreviaAgendamento() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      <Moldura>
        <div className="flex items-center gap-3 bg-tinta px-5 py-4 text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-marca font-titulo text-sm font-extrabold text-tinta">SE</span>
          <div>
            <p className="font-titulo text-base font-bold leading-tight">Studio Exemplo</p>
            <p className="text-xs text-white/60">Botafogo, Rio de Janeiro</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 border-b border-linha px-5 py-3 text-[11px] font-semibold text-apagado">
          {["Serviço", "Dia", "Horário", "Dados"].map((etapa, i) => (
            <span key={etapa} className="flex flex-1 items-center gap-1.5">
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full ${i < 2 ? "bg-tinta text-white" : i === 2 ? "bg-marca text-tinta" : "bg-linha"}`}
              >
                {i < 2 ? <Icone d={ICONES.visto} className="size-3" /> : i + 1}
              </span>
              <span className={i === 2 ? "text-tinta" : "hidden sm:inline"}>{etapa}</span>
              {i < 3 && <span className={`h-0.5 flex-1 rounded ${i < 2 ? "bg-tinta" : "bg-linha"}`} />}
            </span>
          ))}
        </div>
        <div className="grid gap-4 p-5">
          <div className="grid">
            <LinhaPreco nome="Corte" duracao="45 min" preco="R$ 60,00" />
            <LinhaPreco nome="Corte + barba" duracao="75 min" preco="R$ 90,00" ativo />
            <LinhaPreco nome="Barba" duracao="30 min" preco="R$ 40,00" />
          </div>
          <div>
            <p className="text-xs font-semibold text-apagado">Sábado, 13 de dezembro</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {["09:00", "09:45", "10:30", "11:15", "13:00", "13:45", "14:30", "15:15"].map((h) => (
                <span
                  key={h}
                  className={`rounded-lg py-1.5 text-center text-xs font-semibold tabular-nums ${h === "10:30" ? "bg-marca text-tinta" : "bg-fundo text-apagado ring-1 ring-linha"}`}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
          <p className="rounded-xl bg-tinta py-3 text-center text-sm font-bold text-white">Reservar e pagar sinal de R$ 20,00</p>
        </div>
      </Moldura>

      <div className="absolute -right-2 -top-6 hidden sm:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-tinta/20 ring-1 ring-linha sm:-right-8">
        <span className="grid size-9 place-items-center rounded-full bg-pix-suave text-pix-forte">
          <IconePix />
        </span>
        <div>
          <p className="text-xs text-apagado">Pix recebido</p>
          <p className="text-sm font-bold">+ R$ 20,00</p>
        </div>
      </div>
    </div>
  );
}

const INDICADORES = [
  { rotulo: "Hoje", valor: "6", detalhe: "atendimentos", destaque: true },
  { rotulo: "Próximos 7 dias", valor: "23", detalhe: "reservas na agenda" },
  { rotulo: "Sinais recebidos", valor: "R$ 140,00", detalhe: "em 7 confirmadas" },
  { rotulo: "No atendimento", valor: "R$ 410,00", detalhe: "a receber no balcão" },
];

const ATENDIMENTOS = [
  { hora: "09:00", nome: "Rafael M.", servico: "Corte", status: "Confirmada" },
  { hora: "10:30", nome: "Bruno S.", servico: "Corte + barba", status: "Confirmada" },
  { hora: "11:15", nome: "Lucas A.", servico: "Barba", status: "Aguardando Pix" },
];

export function PreviaPainel({ compacta = false }: { compacta?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-lg" aria-hidden>
      <Moldura className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-titulo text-lg font-bold">Agenda</p>
            <p className="text-xs text-apagado">segunda-feira, 8 de dezembro</p>
          </div>
          <span className="rounded-full bg-fundo px-3 py-1 text-xs font-semibold text-apagado ring-1 ring-linha">Studio Exemplo</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {INDICADORES.map((i) => (
            <div key={i.rotulo} className={`rounded-2xl p-3 ${i.destaque ? "bg-marca text-tinta" : "bg-fundo ring-1 ring-linha"}`}>
              <p className={`text-[11px] font-semibold ${i.destaque ? "text-tinta/75" : "text-apagado"}`}>{i.rotulo}</p>
              <p className="mt-0.5 font-titulo text-lg font-bold tabular-nums">{i.valor}</p>
              <p className={`text-[11px] ${i.destaque ? "text-tinta/75" : "text-apagado"}`}>{i.detalhe}</p>
            </div>
          ))}
        </div>
        {!compacta && (
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px]">
            {["hoje", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d, i) => (
              <span
                key={d}
                className={`rounded-lg py-1.5 font-semibold ${i === 0 ? "bg-tinta text-white" : "bg-white text-apagado ring-1 ring-linha"}`}
              >
                {d}
              </span>
            ))}
          </div>
        )}
        <ul className="mt-3 grid gap-1.5">
          {ATENDIMENTOS.map((a) => (
            <li key={a.hora} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-linha">
              <span className="font-titulo text-xs font-bold tabular-nums">{a.hora}</span>
              <span className="min-w-0 flex-1 truncate">
                <span className="font-semibold">{a.nome}</span> <span className="text-apagado">{a.servico}</span>
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${a.status === "Confirmada" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
              >
                {a.status}
              </span>
            </li>
          ))}
        </ul>
      </Moldura>
    </div>
  );
}

function Balao({ de, children }: { de: "cliente" | "ia"; children: React.ReactNode }) {
  const cliente = de === "cliente";
  return (
    <div className={`flex ${cliente ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-snug shadow-sm ${cliente ? "rounded-br-md bg-[#d9fdd3]" : "rounded-bl-md bg-white"}`}
      >
        {children}
      </p>
    </div>
  );
}

export function ConversaIA() {
  return (
    <div className="mx-auto w-full max-w-sm" aria-hidden>
      <Moldura>
        <div className="flex items-center gap-3 bg-tinta px-4 py-3 text-white">
          <span className="grid size-9 place-items-center rounded-full bg-marca font-titulo text-xs font-extrabold text-tinta">SE</span>
          <div className="flex-1">
            <p className="text-sm font-bold leading-tight">Studio Exemplo</p>
            <p className="text-[11px] text-white/60">respondido pela Marcaí IA</p>
          </div>
          <IconeWhatsapp className="size-5 text-white/70" />
        </div>
        <div className="grid gap-2 bg-[#efe7dd] p-4">
          <Balao de="cliente">Oi! Tem horário pra corte amanhã?</Balao>
          <Balao de="ia">Tenho sim. Amanhã estão livres 9:00, 10:30 e 15:15. Qual fica melhor?</Balao>
          <Balao de="cliente">10:30</Balao>
          <div className="flex justify-start">
            <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-white p-3 text-sm shadow-sm">
              <p>Fechado! Para segurar o horário, o sinal é de R$ 20,00:</p>
              <p className="mt-2 flex items-center gap-2 rounded-xl bg-pix-suave px-3 py-2 font-semibold text-pix-forte">
                <IconePix className="size-4" /> Pix copia e cola
              </p>
            </div>
          </div>
          <p className="mx-auto mt-1 flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-tinta">
            <Icone d={ICONES.visto} className="size-3.5 text-pix-forte" /> Reserva confirmada: amanhã, 10:30
          </p>
        </div>
      </Moldura>
    </div>
  );
}
