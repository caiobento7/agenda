import { bloqueiosFuturos } from "@/lib/painel";
import { exigirConta } from "@/lib/sessao";
import { formatarDataLonga, formatarHora, partesLocais } from "@/lib/tempo";
import { acaoCriarBloqueio, acaoRemoverBloqueio } from "../acoes";
import { Avisos, CabecalhoPagina, Cartao } from "../componentes";

type Props = { searchParams: Promise<{ ok?: string; erro?: string }> };
type Bloqueio = Awaited<ReturnType<typeof bloqueiosFuturos>>[number];

/** Um bloqueio sem horário vai da meia-noite à meia-noite seguinte (ver criarBloqueio). */
const QUASE_UM_DIA_MS = 23 * 60 * 60 * 1000;

function ehDiaInteiro(b: Bloqueio, fuso: string) {
  return partesLocais(b.inicio, fuso).minutos === 0 && partesLocais(b.fim, fuso).minutos === 0 && b.fim.getTime() - b.inicio.getTime() >= QUASE_UM_DIA_MS;
}

function LinhaBloqueio({ bloqueio: b, fuso }: { bloqueio: Bloqueio; fuso: string }) {
  const parte = (opcoes: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: fuso, ...opcoes }).format(b.inicio).replace(".", "");
  const diaInteiro = ehDiaInteiro(b, fuso);
  return (
    <li className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-linha">
      <div className="grid size-14 shrink-0 place-content-center rounded-2xl bg-rose-50 text-center leading-none text-rose-700">
        <span className="text-[10px] font-bold uppercase tracking-wide">{parte({ month: "short" })}</span>
        <span className="mt-0.5 font-titulo text-xl font-extrabold tabular-nums">{parte({ day: "2-digit" })}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold first-letter:uppercase">{formatarDataLonga(b.inicio, fuso)}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-apagado">
          {diaInteiro ? (
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700">Dia inteiro</span>
          ) : (
            <span className="rounded-full bg-fundo px-2 py-0.5 text-xs font-semibold text-tinta ring-1 ring-linha tabular-nums">
              {formatarHora(b.inicio, fuso)} às {formatarHora(b.fim, fuso)}
            </span>
          )}
          {b.motivo && <span className="truncate">{b.motivo}</span>}
        </div>
      </div>
      <form action={acaoRemoverBloqueio}>
        <input type="hidden" name="id" value={b.id} />
        <button
          aria-label="Remover"
          className="flex items-center gap-1.5 rounded-lg p-2 text-sm font-medium text-apagado transition hover:bg-rose-50 hover:text-rose-700 sm:px-3 sm:py-1.5"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] sm:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
          </svg>
          <span className="hidden sm:inline">Remover</span>
        </button>
      </form>
    </li>
  );
}

export default async function Bloqueios({ searchParams }: Props) {
  const { negocio } = await exigirConta();
  const q = await searchParams;
  const bloqueios = await bloqueiosFuturos(negocio.id);
  const fuso = negocio.fuso;
  const hoje = partesLocais(new Date(), fuso).data;

  return (
    <div className="grid grid-cols-1 gap-6">
      <CabecalhoPagina titulo="Bloqueios" descricao="Folgas, feriados e compromissos: nesses períodos ninguém consegue reservar." />

      <Avisos ok={q.ok} erro={q.erro} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section aria-labelledby="titulo-lista" className="grid min-w-0 grid-cols-1 gap-3">
          <h2 id="titulo-lista" className="font-titulo text-lg font-bold">
            Próximos bloqueios
          </h2>
          {bloqueios.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-linha px-6 py-12 text-center">
              <p className="font-titulo text-lg font-bold">Nenhum bloqueio futuro</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-apagado">Vai tirar folga ou fechar no feriado? Bloqueie o período e ele some da sua página.</p>
            </div>
          ) : (
            <ul className="grid gap-3">
              {bloqueios.map((b) => (
                <LinhaBloqueio key={b.id} bloqueio={b} fuso={fuso} />
              ))}
            </ul>
          )}
        </section>

        <Cartao id="titulo-novo" titulo="Novo bloqueio" descricao="Escolha o dia e, se quiser, só um pedaço dele." className="lg:sticky lg:top-8">
          <form action={acaoCriarBloqueio} className="grid gap-4">
            <div>
              <label htmlFor="data" className="rotulo">
                Dia
              </label>
              <input id="data" name="data" type="date" min={hoje} required className="campo" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="inicio" className="rotulo">
                  De
                </label>
                <input id="inicio" name="inicio" type="time" className="campo tabular-nums" />
              </div>
              <div>
                <label htmlFor="fim" className="rotulo">
                  Até
                </label>
                <input id="fim" name="fim" type="time" className="campo tabular-nums" />
              </div>
            </div>
            <p className="-mt-2 text-xs text-apagado">Sem horário, o dia inteiro fica bloqueado.</p>
            <div>
              <label htmlFor="motivo" className="rotulo">
                Motivo <span className="font-normal text-apagado">(opcional)</span>
              </label>
              <input id="motivo" name="motivo" maxLength={80} className="campo" placeholder="Feriado" />
            </div>
            <button className="botao w-full !py-3">Bloquear</button>
          </form>
        </Cartao>
      </div>
    </div>
  );
}
