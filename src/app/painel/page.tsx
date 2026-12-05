import { headers } from "next/headers";
import QRCode from "qrcode";
import { formatarReais } from "@/lib/dinheiro";
import { servicosDoNegocio } from "@/lib/painel";
import { reservasDoPeriodo } from "@/lib/reservas";
import { exigirConta } from "@/lib/sessao";
import { formatarDataLonga, instanteLocal, partesLocais, somarDias } from "@/lib/tempo";
import { Indicador, type Linha, LinhaReserva, Semana, SuaPagina } from "./componentes";

const DIAS = 14;
const DIAS_DA_SEMANA = 7;

/** Endereço público do site: APP_URL quando configurado, senão o host desta requisição. */
async function enderecoBase() {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const protocolo = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${protocolo}://${host}`;
}

function ListaDoDia({ titulo, id, linhas, fuso, proximaId }: { titulo: string; id: string; linhas: Linha[]; fuso: string; proximaId?: string }) {
  return (
    <section id={id} aria-label={titulo} className="scroll-mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-linha">
      <h3 className="flex items-center justify-between border-b border-linha px-4 py-3 text-sm font-semibold sm:px-5">
        <span className="first-letter:uppercase">{titulo}</span>
        <span className="text-xs font-medium text-apagado">
          {linhas.length} {linhas.length === 1 ? "atendimento" : "atendimentos"}
        </span>
      </h3>
      <ul className="divide-y divide-linha">
        {linhas.map((l) => (
          <LinhaReserva key={l.reserva.id} linha={l} fuso={fuso} proxima={l.reserva.id === proximaId} />
        ))}
      </ul>
    </section>
  );
}

export default async function Agenda() {
  const { negocio } = await exigirConta();
  const fuso = negocio.fuso;
  const agora = new Date();
  const hoje = partesLocais(agora, fuso).data;
  const [linhas, servicos, base] = await Promise.all([
    reservasDoPeriodo(negocio.id, fuso, hoje, somarDias(hoje, DIAS - 1)),
    servicosDoNegocio(negocio.id),
    enderecoBase(),
  ]);

  const porDia = new Map<string, Linha[]>();
  for (const l of linhas) {
    const dia = partesLocais(l.reserva.inicio, fuso).data;
    porDia.set(dia, [...(porDia.get(dia) ?? []), l]);
  }
  const precoDe = new Map(servicos.map((s) => [s.id, s.precoCentavos]));
  const confirmadas = linhas.filter((l) => l.reserva.status === "confirmada");
  const sinais = confirmadas.reduce((t, l) => t + l.reserva.sinalCentavos, 0);
  const noAtendimento = confirmadas.reduce((t, l) => t + (precoDe.get(l.reserva.servicoId) ?? 0) - l.reserva.sinalCentavos, 0);
  const deHoje = porDia.get(hoje) ?? [];
  const proxima = deHoje.find((l) => l.reserva.fim > agora && l.reserva.status !== "conflito");
  const semana = Array.from({ length: DIAS_DA_SEMANA }, (_, i) => {
    const data = somarDias(hoje, i);
    return { data, total: porDia.get(data)?.length ?? 0 };
  });
  const naSemana = semana.reduce((t, d) => t + d.total, 0);
  const seguintes = [...porDia].filter(([dia]) => dia !== hoje);

  const url = `${base}/${negocio.slug}`;
  const endereco = url.replace(/^https?:\/\//, "");
  const qrCode = await QRCode.toDataURL(url, { margin: 1, width: 360, color: { dark: "#16142b", light: "#ffffff" } });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
      <div className="grid min-w-0 gap-6">
        <div>
          <h1 className="font-titulo text-2xl font-extrabold tracking-tight">Agenda</h1>
          <p className="text-sm text-apagado first-letter:uppercase">{formatarDataLonga(instanteLocal(hoje, 12 * 60, fuso)!, fuso)}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Indicador destaque rotulo="Hoje" valor={String(deHoje.length)} detalhe={deHoje.length === 1 ? "atendimento" : "atendimentos"} />
          <Indicador rotulo="Próximos 7 dias" valor={String(naSemana)} detalhe="reservas na agenda" />
          <Indicador rotulo="Sinais recebidos" valor={formatarReais(sinais)} detalhe={`em ${confirmadas.length} confirmadas`} />
          <Indicador rotulo="No atendimento" valor={formatarReais(noAtendimento)} detalhe="a receber no balcão" />
        </div>

        <Semana dias={semana} fuso={fuso} hoje={hoje} />

        <section aria-labelledby="titulo-hoje" className="grid gap-3">
          <h2 id="titulo-hoje" className="font-titulo text-lg font-bold">
            Hoje
          </h2>
          {deHoje.length > 0 ? (
            <ListaDoDia titulo={formatarDataLonga(deHoje[0]!.reserva.inicio, fuso)} id={`dia-${hoje}`} linhas={deHoje} fuso={fuso} proximaId={proxima?.reserva.id} />
          ) : (
            <p className="rounded-3xl bg-white px-5 py-8 text-center text-sm text-apagado ring-1 ring-linha">Nenhum atendimento hoje.</p>
          )}
        </section>

        <section aria-labelledby="titulo-proximos" className="grid gap-3">
          <h2 id="titulo-proximos" className="font-titulo text-lg font-bold">
            Próximos dias
          </h2>
          {seguintes.length > 0 ? (
            seguintes.map(([dia, doDia]) => (
              <ListaDoDia key={dia} titulo={formatarDataLonga(doDia[0]!.reserva.inicio, fuso)} id={`dia-${dia}`} linhas={doDia} fuso={fuso} />
            ))
          ) : (
            <div className="rounded-3xl bg-white px-5 py-10 text-center ring-1 ring-linha">
              <p className="font-titulo font-bold">Nenhuma reserva nos próximos {DIAS} dias</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-apagado">Divulgue o link da sua página: quem agendar aparece aqui na hora.</p>
            </div>
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-6">
        <SuaPagina url={url} endereco={endereco} qrCode={qrCode} />
      </aside>
    </div>
  );
}
