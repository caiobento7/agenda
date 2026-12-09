import Link from "next/link";
import { IconePix } from "@/components/icones";
import { formatarReais } from "@/lib/dinheiro";
import type { agendaPublica } from "@/lib/reservas";
import { formatarHora, instanteLocal, partesLocais } from "@/lib/tempo";

type Agenda = NonNullable<Awaited<ReturnType<typeof agendaPublica>>>;
type Servico = Agenda["servicos"][number];
type Dia = Agenda["dias"][number];
type Horario = Agenda["horarios"][number];

const ETAPAS = ["Consulta", "Dia", "Horário", "Dados"] as const;

/**
 * As quatro etapas no topo: cada uma é um traço de 3px com o nome embaixo. O traço fica na cor de
 * destaque quando a etapa já foi feita ou é a atual; o nome da atual fica em grafite e mais forte.
 */
export function Etapas({ feitas }: { feitas: readonly boolean[] }) {
  const atual = feitas.findIndex((f) => !f);
  return (
    <ol aria-label="Etapas do agendamento" className="grid min-w-0 flex-1 grid-cols-4 gap-1.5 sm:gap-3">
      {ETAPAS.map((nome, i) => {
        const feito = feitas[i];
        const corrente = i === atual;
        return (
          <li key={nome} aria-current={corrente ? "step" : undefined} className="grid gap-1.5 text-xs">
            <span aria-hidden className={`h-[3px] rounded-full transition-colors duration-300 ${feito || corrente ? "bg-accent" : "bg-line-soft"}`} />
            <span className={`truncate ${corrente ? "font-semibold text-ink" : feito ? "text-muted" : "text-subtle"}`}>
              {nome}
              <span className="sr-only">{feito ? " (feita)" : ""}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Cartão de uma etapa. O título é o nome da região (os testes e leitores de tela procuram por ele). */
export function Passo(p: { titulo: string; id: string; detalhe?: string | null; children: React.ReactNode }) {
  return (
    <section id={p.id} aria-labelledby={`${p.id}-titulo`} className="scroll-mt-24 rounded-xl border border-line bg-white px-3 py-4 sm:p-6">
      <header className="mb-4">
        <h2 id={`${p.id}-titulo`} className="text-lg font-semibold">
          {p.titulo}
        </h2>
        {p.detalhe && <p className="mt-0.5 text-sm text-subtle first-letter:uppercase">{p.detalhe}</p>}
      </header>
      {p.children}
    </section>
  );
}

function textoSinal(s: Servico) {
  return s.sinalCentavos > 0 ? `sinal de ${formatarReais(s.sinalCentavos)} no Pix` : "sem sinal, paga no consultório";
}

/** Os serviços como a tabela de preços da parede: nome, pontilhado e preço. */
export function ListaServicos({ servicos, hrefDe }: { servicos: Servico[]; hrefDe: (s: Servico) => string }) {
  if (servicos.length === 0) {
    return <p className="rounded-xl bg-surface-subtle px-4 py-8 text-center text-sm text-muted">Nenhuma consulta disponível no momento.</p>;
  }
  const temSinal = servicos.some((s) => s.sinalCentavos > 0);
  return (
    <>
      <ul className="grid gap-2">
        {servicos.map((s) => (
          <li key={s.id}>
            <Link href={hrefDe(s)} className="opcao group grid gap-1 rounded-xl p-4">
              <span className="flex items-baseline justify-between gap-3 font-semibold">
                <span className="min-w-0">{s.nome}</span>
                <span className="shrink-0 tabular-nums">{formatarReais(s.precoCentavos)}</span>
              </span>
              <span className="flex items-center justify-between gap-3 text-[13px] text-subtle">
                <span>
                  {s.duracaoMin} min · <span className={s.sinalCentavos > 0 ? "text-accent" : ""}>{textoSinal(s)}</span>
                </span>
                <span aria-hidden className="shrink-0 font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100 max-sm:hidden">
                  Escolher
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {temSinal && (
        <p className="mt-3 flex gap-2.5 rounded-lg bg-accent-soft px-3.5 py-3 text-[13px] text-success-fg">
          <IconePix className="mt-0.5 size-4 text-accent" />
          Nas consultas com sinal, você paga uma parte no Pix para garantir o horário. O resto é pago no consultório.
        </p>
      )}
    </>
  );
}

/** O serviço já escolhido, numa linha, com o atalho para trocar. */
export function ServicoEscolhido({ servico, hrefTrocar }: { servico: Servico; hrefTrocar: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-line bg-page px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{servico.nome}</p>
        <p className="mt-0.5 text-[13px] text-subtle">
          {servico.duracaoMin} min · {formatarReais(servico.precoCentavos)}
        </p>
      </div>
      <Link
        href={hrefTrocar}
        className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-ink underline underline-offset-2 hover:text-muted"
      >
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
      <p className="mb-2 text-sm font-medium text-muted first-letter:uppercase">{rotuloMeses(p.dias, p.fuso)}</p>
      <ul className="grid grid-cols-7 gap-1 sm:gap-2">
        {p.dias.map((d) => {
          const meioDia = instanteLocal(d.data, 12 * 60, p.fuso)!;
          const semana = d.data === hoje ? "hoje" : formato({ weekday: "short" }).format(meioDia).replace(".", "");
          const dia = formato({ day: "2-digit" }).format(meioDia);
          const ativo = d.data === p.escolhido;
          const classe = `opcao flex flex-col items-center py-2 ${ativo ? "dia-ativo" : d.aberto ? "" : "dia-fechado"}`;
          const conteudo = (
            <>
              <span className={`text-[11px] ${ativo ? "text-white/75" : d.aberto ? "text-subtle" : ""}`}>{semana}</span>
              <span className="text-base font-semibold leading-tight tabular-nums">{dia}</span>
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
      <p className="rounded-xl bg-surface-subtle px-4 py-8 text-center text-sm text-muted">
        Nenhum horário livre neste dia. Escolha outro dia acima.
      </p>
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
          <p className="mb-2 text-sm font-medium text-muted">
            {t.nome}
            <span className="font-normal text-subtle">, {t.lista.length === 1 ? "1 horário" : `${t.lista.length} horários`}</span>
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
                    className={`opcao block min-h-11 py-2.5 text-center text-sm font-medium tabular-nums ${ativo ? "opcao-ativa" : ""}`}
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
        <dt className="text-muted">Valor da consulta</dt>
        <dd className="font-medium tabular-nums">{formatarReais(servico.precoCentavos)}</dd>
      </div>
      <div className="flex justify-between rounded-lg bg-accent-soft px-3 py-2 text-accent">
        <dt className="font-medium">Agora, via Pix</dt>
        <dd className="font-semibold tabular-nums">{formatarReais(servico.sinalCentavos)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted">No consultório</dt>
        <dd className="font-medium tabular-nums">{formatarReais(restante)}</dd>
      </div>
    </dl>
  );
}

/** Resumo em forma de comprovante, fixo ao lado no computador. */
export function ResumoLateral({ negocio, servico, dia, horario }: Resumo) {
  return (
    <aside className="hidden lg:block" aria-label="Resumo do agendamento">
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        <div className="border-b border-line px-5 py-4">
          <p className="text-base font-semibold">Seu horário</p>
          <p className="mt-0.5 text-[13px] text-subtle">{negocio}</p>
        </div>
        {servico ? (
          <>
            <dl className="grid gap-3 px-5 py-4 text-sm">
              {[
                ["Consulta", servico.nome],
                ["Dia", dia],
                ["Horário", horario],
              ].map(([rotulo, valor]) => (
                <div key={rotulo} className="flex justify-between gap-3">
                  <dt className="text-muted">{rotulo}</dt>
                  <dd className={`text-right font-medium first-letter:uppercase ${valor ? "" : "font-normal text-subtle"}`}>
                    {valor ?? "a escolher"}
                  </dd>
                </div>
              ))}
            </dl>
            <div aria-hidden className="mx-5 border-t border-line-soft" />
            <div className="px-5 py-4">
              <Valores servico={servico} />
            </div>
          </>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-subtle">Escolha uma consulta e o resumo aparece aqui.</p>
        )}
      </div>
      <p className="mt-3 px-1 text-xs text-subtle">Cancelamentos e dúvidas: fale direto com {negocio}.</p>
    </aside>
  );
}

/** No celular, o resumo fica preso no rodapé enquanto a pessoa escolhe o dia e o horário. */
export function ResumoRodape({ servico, dia, horario }: Resumo) {
  if (!servico) return null;
  const quando = [dia, horario].filter(Boolean).join(", ");
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-white px-5 py-3 lg:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{servico.nome}</p>
          <p className="truncate text-xs text-subtle first-letter:uppercase">{quando || "Escolha o dia"}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs text-subtle">{servico.sinalCentavos > 0 ? "Agora, via Pix" : "No consultório"}</p>
          <p className="font-semibold tabular-nums">{formatarReais(servico.sinalCentavos > 0 ? servico.sinalCentavos : servico.precoCentavos)}</p>
        </div>
      </div>
    </div>
  );
}
