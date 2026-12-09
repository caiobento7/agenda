import Link from "next/link";
import { IconePix } from "@/components/icones";
import { formatarReais } from "@/lib/dinheiro";
import type { agendaPublica } from "@/lib/reservas";
import { formatarHora, instanteLocal, partesLocais } from "@/lib/tempo";

type Agenda = NonNullable<Awaited<ReturnType<typeof agendaPublica>>>;
type Servico = Agenda["servicos"][number];
type Dia = Agenda["dias"][number];
type Horario = Agenda["horarios"][number];

function Visto({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" />
    </svg>
  );
}

const ETAPAS = ["Serviço", "Dia", "Horário", "Seus dados"] as const;

/**
 * As quatro etapas no topo, que vão se completando: a feita ganha o ✓ e a linha até a próxima se
 * preenche; a atual fica em destaque. No celular só a atual mostra o nome.
 */
export function Etapas({ feitas }: { feitas: readonly boolean[] }) {
  const atual = feitas.findIndex((f) => !f);
  return (
    <ol aria-label="Etapas do agendamento" className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
      {ETAPAS.map((nome, i) => {
        const feito = feitas[i];
        const corrente = i === atual;
        const ultimo = i === ETAPAS.length - 1;
        const circulo = feito
          ? "bg-tinta text-white"
          : corrente
            ? "bg-marca text-sobre-marca ring-4 ring-marca/20"
            : "bg-fundo text-apagado ring-1 ring-linha";
        return (
          <li key={nome} aria-current={corrente ? "step" : undefined} className={`flex items-center gap-2 sm:gap-3 ${ultimo ? "" : "flex-1"}`}>
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full font-titulo text-sm font-bold transition-colors duration-300 ${circulo}`}
            >
              {feito ? <Visto /> : i + 1}
              <span className="sr-only">{feito ? " (feita)" : ""}</span>
            </span>
            <span
              className={`whitespace-nowrap text-sm font-semibold ${corrente ? "text-tinta" : `max-sm:hidden ${feito ? "text-tinta" : "text-apagado"}`}`}
            >
              {nome}
            </span>
            {!ultimo && (
              <span aria-hidden className="relative h-1 min-w-4 flex-1 overflow-hidden rounded-full bg-linha">
                <span
                  className={`absolute inset-y-0 left-0 rounded-full bg-tinta transition-[width] duration-500 ease-out ${feito ? "w-full" : "w-0"}`}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Cartão de uma etapa. O título é o nome da região (os testes e leitores de tela procuram por ele). */
export function Passo(p: { titulo: string; id: string; detalhe?: string | null; children: React.ReactNode }) {
  return (
    <section id={p.id} aria-labelledby={`${p.id}-titulo`} className="scroll-mt-24 rounded-3xl bg-white p-5 ring-1 ring-linha sm:p-7">
      <header className="mb-4">
        <h2 id={`${p.id}-titulo`} className="font-titulo text-xl font-semibold tracking-tight">
          {p.titulo}
        </h2>
        {p.detalhe && <p className="mt-1 text-sm text-apagado first-letter:uppercase">{p.detalhe}</p>}
      </header>
      {p.children}
    </section>
  );
}

function textoSinal(s: Servico) {
  return s.sinalCentavos > 0 ? `sinal de ${formatarReais(s.sinalCentavos)} no Pix` : "sem sinal, paga no atendimento";
}

/** Os serviços como a tabela de preços da parede: nome, pontilhado e preço. */
export function ListaServicos({ servicos, hrefDe }: { servicos: Servico[]; hrefDe: (s: Servico) => string }) {
  if (servicos.length === 0) {
    return <p className="rounded-2xl bg-fundo px-4 py-8 text-center text-sm text-apagado">Nenhum serviço disponível no momento.</p>;
  }
  const temSinal = servicos.some((s) => s.sinalCentavos > 0);
  return (
    <>
      <ul className="-mx-3 grid">
        {servicos.map((s) => (
          <li key={s.id}>
            <Link
              href={hrefDe(s)}
              className="group block rounded-2xl px-3 py-3.5 transition-colors hover:bg-marca-suave/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-forte"
            >
              <span className="flex items-baseline gap-2">
                <span className="min-w-0 font-titulo text-base sm:text-[17px] font-semibold leading-snug">{s.nome}</span>
                <span
                  aria-hidden
                  className="mb-1 min-w-6 flex-1 border-b-2 border-dotted border-linha transition-colors group-hover:border-marca/50"
                />
                <span className="shrink-0 font-titulo text-base sm:text-[17px] font-semibold tabular-nums">{formatarReais(s.precoCentavos)}</span>
              </span>
              <span className="mt-1 flex items-center justify-between gap-3 text-sm text-apagado">
                <span>
                  {s.duracaoMin} min, <span className={s.sinalCentavos > 0 ? "font-medium text-pix-forte" : ""}>{textoSinal(s)}</span>
                </span>
                <span
                  aria-hidden
                  className="shrink-0 font-semibold text-marca-forte opacity-0 transition-opacity group-hover:opacity-100 max-sm:hidden"
                >
                  Escolher
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {temSinal && (
        <p className="mt-4 flex gap-2.5 rounded-2xl bg-pix-suave/70 px-4 py-3 text-sm text-pix-forte">
          <IconePix className="mt-0.5 size-4" />
          Nos serviços com sinal, você paga uma parte no Pix para garantir o horário. O resto é pago no atendimento.
        </p>
      )}
    </>
  );
}

/** O serviço já escolhido, numa linha, com o atalho para trocar. */
export function ServicoEscolhido({ servico, hrefTrocar }: { servico: Servico; hrefTrocar: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-fundo px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-titulo text-[17px] font-semibold leading-snug">{servico.nome}</p>
        <p className="mt-0.5 text-sm text-apagado">
          {servico.duracaoMin} min, {formatarReais(servico.precoCentavos)}
        </p>
      </div>
      <Link href={hrefTrocar} className="text-sm font-semibold text-marca-forte hover:underline">
        Trocar
      </Link>
    </div>
  );
}

function rotuloMeses(dias: Dia[], fuso: string) {
  const mes = (d: Dia) => new Intl.DateTimeFormat("pt-BR", { timeZone: fuso, month: "long" }).format(instanteLocal(d.data, 12 * 60, fuso)!);
  const primeiro = mes(dias[0]!);
  const ultimo = mes(dias[dias.length - 1]!);
  return primeiro === ultimo ? primeiro : `${primeiro} e ${ultimo}`;
}

/** Duas semanas em grade, sem barra de rolagem. Dias fechados aparecem apagados e não são links. */
export function GradeDias(p: { dias: Dia[]; escolhido: string | null; fuso: string; hrefDe: (data: string) => string }) {
  if (p.dias.length === 0) return null;
  const hoje = partesLocais(new Date(), p.fuso).data;
  const formato = (opcoes: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: p.fuso, ...opcoes });
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-apagado first-letter:uppercase">{rotuloMeses(p.dias, p.fuso)}</p>
      <ul className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {p.dias.map((d) => {
          const meioDia = instanteLocal(d.data, 12 * 60, p.fuso)!;
          const semana = d.data === hoje ? "hoje" : formato({ weekday: "short" }).format(meioDia).replace(".", "");
          const dia = formato({ day: "2-digit" }).format(meioDia);
          const ativo = d.data === p.escolhido;
          const classe = `flex flex-col items-center rounded-xl py-2 transition-colors ${
            ativo
              ? "bg-marca text-sobre-marca shadow-lg shadow-marca/25"
              : d.aberto
                ? "bg-fundo hover:bg-marca-suave hover:text-marca-forte"
                : "text-apagado/40"
          }`;
          const conteudo = (
            <>
              <span className={`text-[11px] font-semibold ${ativo ? "text-sobre-marca/75" : d.aberto ? "text-apagado" : ""}`}>{semana}</span>
              <span className="font-titulo text-lg font-semibold leading-tight tabular-nums">{dia}</span>
            </>
          );
          return (
            <li key={d.data}>
              {d.aberto ? (
                <Link href={p.hrefDe(d.data)} aria-current={ativo ? "date" : undefined} className={classe}>
                  {conteudo}
                </Link>
              ) : (
                <span className={classe} title="Fechado">
                  {conteudo}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const TURNOS = [
  { nome: "Manhã", de: 0, ate: 12 * 60 },
  { nome: "Tarde", de: 12 * 60, ate: 18 * 60 },
  { nome: "Noite", de: 18 * 60, ate: 24 * 60 },
] as const;

/** Horários livres separados por turno. O texto de cada link é só a hora. */
export function GradeHorarios(p: { horarios: Horario[]; escolhido: Horario | null; fuso: string; hrefDe: (h: Horario) => string }) {
  if (p.horarios.length === 0) {
    return (
      <p className="rounded-2xl bg-fundo px-4 py-8 text-center text-sm text-apagado">Nenhum horário livre neste dia. Escolha outro dia acima.</p>
    );
  }
  const turnos = TURNOS.map((t) => ({
    ...t,
    lista: p.horarios.filter((h) => {
      const m = partesLocais(h.inicio, p.fuso).minutos;
      return m >= t.de && m < t.ate;
    }),
  })).filter((t) => t.lista.length > 0);
  return (
    <div className="grid gap-5">
      {turnos.map((t) => (
        <div key={t.nome}>
          <p className="mb-2 text-sm font-semibold text-apagado">
            {t.nome}
            <span className="font-normal">, {t.lista.length === 1 ? "1 horário" : `${t.lista.length} horários`}</span>
          </p>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-8">
            {t.lista.map((h) => {
              const iso = h.inicio.toISOString();
              const ativo = iso === p.escolhido?.inicio.toISOString();
              return (
                <li key={iso}>
                  <Link
                    href={p.hrefDe(h)}
                    aria-current={ativo ? "time" : undefined}
                    className={`block rounded-full border py-2 text-center text-sm font-semibold tabular-nums transition-colors ${
                      ativo
                        ? "border-marca bg-marca text-sobre-marca shadow-lg shadow-marca/25"
                        : "border-linha bg-white hover:border-marca hover:text-marca-forte"
                    }`}
                  >
                    {formatarHora(h.inicio, p.fuso)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

type Resumo = {
  negocio: string;
  servico: Servico | null;
  dia: string | null;
  horario: string | null;
};

function Valores({ servico }: { servico: Servico }) {
  const restante = servico.precoCentavos - servico.sinalCentavos;
  return (
    <dl className="grid gap-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-apagado">Valor do serviço</dt>
        <dd className="font-medium tabular-nums">{formatarReais(servico.precoCentavos)}</dd>
      </div>
      <div className="flex justify-between rounded-xl bg-pix-suave px-3 py-2 text-pix-forte">
        <dt className="font-medium">Agora, via Pix</dt>
        <dd className="font-bold tabular-nums">{formatarReais(servico.sinalCentavos)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-apagado">No atendimento</dt>
        <dd className="font-medium tabular-nums">{formatarReais(restante)}</dd>
      </div>
    </dl>
  );
}

/** Resumo em forma de comprovante, fixo ao lado no computador. */
export function ResumoLateral({ negocio, servico, dia, horario }: Resumo) {
  return (
    <aside className="hidden lg:block" aria-label="Resumo do agendamento">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-linha">
        <div className="bg-tinta px-5 py-4 text-white">
          <p className="font-titulo text-lg font-semibold">Seu horário</p>
          <p className="mt-0.5 text-sm text-white/70">{negocio}</p>
        </div>
        {servico ? (
          <>
            <dl className="grid gap-3 px-5 py-4 text-sm">
              {[
                ["Serviço", servico.nome],
                ["Dia", dia],
                ["Horário", horario],
              ].map(([rotulo, valor]) => (
                <div key={rotulo} className="flex justify-between gap-3">
                  <dt className="text-apagado">{rotulo}</dt>
                  <dd className={`text-right font-medium first-letter:uppercase ${valor ? "" : "text-apagado/60"}`}>{valor ?? "a escolher"}</dd>
                </div>
              ))}
            </dl>
            <div aria-hidden className="relative mx-5 border-t border-dashed border-linha">
              <span className="absolute -left-7 -top-2 size-4 rounded-full bg-fundo" />
              <span className="absolute -right-7 -top-2 size-4 rounded-full bg-fundo" />
            </div>
            <div className="px-5 py-4">
              <Valores servico={servico} />
            </div>
          </>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-apagado">Escolha um serviço e o resumo aparece aqui.</p>
        )}
      </div>
      <p className="mt-3 px-1 text-xs text-apagado">Cancelamentos e dúvidas: fale direto com {negocio}.</p>
    </aside>
  );
}

/** No celular, o resumo fica preso no rodapé enquanto a pessoa escolhe o dia e o horário. */
export function ResumoRodape({ servico, dia, horario }: Resumo) {
  if (!servico) return null;
  const quando = [dia, horario].filter(Boolean).join(", ");
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-linha bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgb(28_18_16/0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{servico.nome}</p>
          <p className="truncate text-xs text-apagado first-letter:uppercase">{quando || "Escolha o dia"}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[11px] text-apagado">{servico.sinalCentavos > 0 ? "Agora, via Pix" : "No atendimento"}</p>
          <p className="font-bold tabular-nums text-marca-forte">
            {formatarReais(servico.sinalCentavos > 0 ? servico.sinalCentavos : servico.precoCentavos)}
          </p>
        </div>
      </div>
    </div>
  );
}
