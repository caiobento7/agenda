import Link from "next/link";
import { Aviso, Iniciais, SeloStatus } from "@/components/ui";
import type { reservasDoPeriodo } from "@/lib/reservas";
import { formatarHora, instanteLocal } from "@/lib/tempo";
import { acaoCancelarReserva } from "./acoes";
import { CopiarLink } from "./copiar-link";

export type Linha = Awaited<ReturnType<typeof reservasDoPeriodo>>[number];

/** Título da seção do painel com uma linha de explicação e, opcionalmente, algo à direita. */
export function CabecalhoPagina({ titulo, descricao, children }: { titulo: string; descricao: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-titulo text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-[30px]">{titulo}</h1>
        <p className="mt-1 text-sm text-subtle first-letter:uppercase">{descricao}</p>
      </div>
      {children}
    </div>
  );
}

/** Mensagens de retorno das ações (?ok= e ?erro= na URL). */
export function Avisos({ ok, erro }: { ok?: string; erro?: string }) {
  if (!ok && !erro) return null;
  return (
    <div className="grid gap-2">
      {ok && <Aviso tipo="ok">{ok}</Aviso>}
      {erro && <Aviso>{erro}</Aviso>}
    </div>
  );
}

/** Campo com a unidade escrita dentro, à esquerda (R$) ou à direita (min). */
export function CampoComUnidade({ unidade, lado = "fim", children }: { unidade: string; lado?: "inicio" | "fim"; children: React.ReactNode }) {
  return (
    <div className={`relative [&_.campo]:tabular-nums ${lado === "inicio" ? "[&_.campo]:pl-10" : "[&_.campo]:pr-12"}`}>
      {children}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 flex items-center text-sm font-medium text-apagado ${lado === "inicio" ? "left-3" : "right-3"}`}
      >
        {unidade}
      </span>
    </div>
  );
}

/** Um cartão branco de seção do painel, com título e uma linha de apoio. */
export function Cartao({
  id,
  titulo,
  descricao,
  className = "",
  children,
}: {
  id: string;
  titulo: string;
  descricao?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`rounded-2xl border border-line bg-white p-5 sm:p-6 ${className}`}>
      <h2 id={id} className="text-lg font-semibold">
        {titulo}
      </h2>
      {descricao && <p className="mt-1 text-sm text-apagado">{descricao}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Um número do período, com o rótulo e uma explicação curta embaixo. */
export function Indicador({ rotulo, valor, detalhe }: { rotulo: string; valor: string; detalhe: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-[13px] text-subtle">{rotulo}</p>
      <p className="mt-1 whitespace-nowrap font-titulo text-2xl font-semibold tracking-[-0.02em] tabular-nums">{valor}</p>
      <p className="mt-0.5 text-xs text-subtle">{detalhe}</p>
    </div>
  );
}

/** Os próximos dias lado a lado, com quantos atendimentos tem em cada um. Clicar num dia mostra só ele. */
export function Semana({
  dias,
  fuso,
  hoje,
  selecionado,
}: {
  dias: { data: string; total: number }[];
  fuso: string;
  hoje: string;
  selecionado: string;
}) {
  const formato = (opcoes: Intl.DateTimeFormatOptions, data: string) =>
    new Intl.DateTimeFormat("pt-BR", { timeZone: fuso, ...opcoes }).format(instanteLocal(data, 12 * 60, fuso)!).replace(".", "");
  return (
    <ol aria-label="Escolha o dia" className="grid grid-cols-7 gap-1.5 sm:gap-2">
      {dias.map((d) => {
        const ativo = d.data === selecionado;
        const ehHoje = d.data === hoje;
        const classe = `opcao flex flex-col items-center rounded-xl py-2.5 ${ativo ? "dia-ativo" : ehHoje ? "border-ink" : ""}`;
        return (
          <li key={d.data}>
            <Link
              href={d.data === hoje ? "/painel" : `/painel?dia=${d.data}`}
              scroll={false}
              aria-current={ativo ? "date" : undefined}
              className={classe}
            >
              <span className={`text-[11px] ${ativo ? "text-white/75" : "text-subtle"}`}>
                {ehHoje ? "hoje" : formato({ weekday: "short" }, d.data)}
              </span>
              <span className="text-lg font-semibold leading-tight tabular-nums">{formato({ day: "2-digit" }, d.data)}</span>
              <span className={`mt-1 text-[11px] font-medium ${ativo ? "text-white" : d.total > 0 ? "text-accent" : "text-subtle"}`}>
                {d.total > 0 ? (
                  <>
                    {d.total}
                    <span className="hidden sm:inline">{d.total === 1 ? " consulta" : " consultas"}</span>
                  </>
                ) : (
                  "livre"
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Uma reserva na lista: horário, cliente, serviço, contato e a ação de cancelar. */
export function LinhaReserva({ linha, fuso, proxima = false }: { linha: Linha; fuso: string; proxima?: boolean }) {
  const { reserva, servico } = linha;
  return (
    <li className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 sm:px-5 ${proxima ? "bg-accent-soft/60" : ""}`}>
      <div className="w-14 shrink-0">
        <p className="font-semibold tabular-nums">{formatarHora(reserva.inicio, fuso)}</p>
        <p className="text-xs text-subtle tabular-nums">{formatarHora(reserva.fim, fuso)}</p>
      </div>
      <Iniciais nome={reserva.clienteNome} />
      <div className="min-w-0 flex-1 basis-40">
        <p className="truncate font-semibold">
          {reserva.clienteNome}
          {proxima && <span className="pilula ml-2 bg-accent-soft text-accent">Próximo</span>}
        </p>
        <p className="truncate text-sm text-muted">{servico.nome}</p>
        <span className="block truncate text-xs text-subtle">
          {reserva.clienteEmail}
          {reserva.clienteTelefone ? ` · ${reserva.clienteTelefone}` : ""}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <SeloStatus status={reserva.status} />
        {reserva.status === "confirmada" && (
          <form action={acaoCancelarReserva}>
            <input type="hidden" name="id" value={reserva.id} />
            <button className="botao-pequeno hover:text-danger-fg">Cancelar</button>
          </form>
        )}
      </div>
    </li>
  );
}

/** Link da página pública com botão de copiar e o QR Code para imprimir ou postar. */
export function SuaPagina({ url, endereco, qrCode }: { url: string; endereco: string; qrCode: string }) {
  return (
    <section aria-labelledby="titulo-sua-pagina" className="rounded-2xl border border-line bg-white p-5">
      <h2 id="titulo-sua-pagina" className="font-titulo text-lg font-bold">
        Sua página
      </h2>
      <p className="mt-1 text-sm text-apagado">Coloque na bio do Instagram, no WhatsApp ou imprima o QR Code para a recepção.</p>
      <p className="mt-4 truncate rounded-xl bg-fundo px-3 py-2.5 font-mono text-sm text-tinta">{endereco}</p>
      <div className="mt-3 grid gap-2">
        <CopiarLink url={url} />
        <a href={url} target="_blank" rel="noreferrer" className="botao-secundario">
          Abrir página ↗
        </a>
      </div>
      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-fundo p-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- QR Code gerado no servidor como data URL */}
        <img
          src={qrCode}
          alt={`QR Code da página ${endereco}`}
          width={96}
          height={96}
          className="size-24 rounded-xl bg-white p-1.5 ring-1 ring-linha"
        />
        <div className="text-sm">
          <p className="font-semibold">QR Code</p>
          <a href={qrCode} download="qr-code-agenda.png" className="mt-1 inline-block font-semibold text-marca-forte hover:underline">
            Baixar imagem
          </a>
        </div>
      </div>
    </section>
  );
}
