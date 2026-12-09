import { expedienteDoNegocio } from "@/lib/painel";
import { exigirConta } from "@/lib/sessao";
import { minutosParaHora } from "@/lib/tempo";
import { acaoSalvarExpediente, acaoSalvarRegras } from "../acoes";
import { Avisos, CabecalhoPagina, CampoComUnidade, Cartao } from "../componentes";

const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const FUSOS = ["America/Sao_Paulo", "America/Manaus", "America/Cuiaba", "America/Recife", "America/Rio_Branco", "America/Noronha"];
/** Segunda a domingo, a ordem de quem trabalha com agenda. */
const ORDEM_DOS_DIAS = [1, 2, 3, 4, 5, 6, 0];

type Props = { searchParams: Promise<{ ok?: string; erro?: string }> };
type Faixa = { inicioMin: number; fimMin: number };

function CampoHora({ nome, dia, turno, ponta, valor }: { nome: string; dia: number; turno: 1 | 2; ponta: "i" | "f"; valor?: number }) {
  return (
    <input
      name={`d${dia}${ponta}${turno}`}
      type="time"
      step={300}
      defaultValue={valor !== undefined ? minutosParaHora(valor) : ""}
      aria-label={`${nome} ${ponta === "i" ? "início" : "fim"} ${turno}º turno`}
      className="campo !w-auto min-w-0 flex-1 !px-2 !py-2 text-center tabular-nums"
    />
  );
}

function Turno({ nome, dia, turno, faixa }: { nome: string; dia: number; turno: 1 | 2; faixa?: Faixa }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-16 shrink-0 text-xs font-medium text-apagado sm:hidden">{turno}º turno</span>
      <CampoHora nome={nome} dia={dia} turno={turno} ponta="i" valor={faixa?.inicioMin} />
      <span aria-hidden className="text-apagado">
        –
      </span>
      <CampoHora nome={nome} dia={dia} turno={turno} ponta="f" valor={faixa?.fimMin} />
    </div>
  );
}

function CampoRegra({
  id,
  rotulo,
  ajuda,
  unidade,
  ...campo
}: { id: string; rotulo: string; ajuda: string; unidade: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="rotulo">
        {rotulo}
      </label>
      <CampoComUnidade unidade={unidade}>
        <input id={id} name={id} type="number" className="campo" {...campo} />
      </CampoComUnidade>
      <p className="mt-1.5 text-xs text-apagado">{ajuda}</p>
    </div>
  );
}

export default async function Expediente({ searchParams }: Props) {
  const { negocio } = await exigirConta();
  const q = await searchParams;
  const faixas = await expedienteDoNegocio(negocio.id);
  const doDia = (dia: number) => faixas.filter((f) => f.diaSemana === dia);
  const abertos = DIAS.filter((_, dia) => doDia(dia).length > 0).length;

  return (
    <div className="grid max-w-4xl grid-cols-1 gap-6">
      <CabecalhoPagina titulo="Expediente" descricao="Os dias e horários em que sua página aceita reservas.">
        <p className="rounded-full bg-white px-3 py-1.5 text-sm text-apagado ring-1 ring-linha">
          <strong className="font-semibold text-tinta">{abertos}</strong> {abertos === 1 ? "dia aberto" : "dias abertos"} na semana
        </p>
      </CabecalhoPagina>

      <Avisos ok={q.ok} erro={q.erro} />

      <Cartao
        id="titulo-semana"
        titulo="Horário de atendimento"
        descricao="Deixe em branco os dias fechados. O segundo turno é opcional (ex.: depois do almoço)."
      >
        <form action={acaoSalvarExpediente} className="grid gap-2">
          <div
            aria-hidden
            className="hidden grid-cols-[8.5rem_1fr_1fr] gap-4 px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-apagado sm:grid"
          >
            <span>Dia</span>
            <span>1º turno</span>
            <span>2º turno (opcional)</span>
          </div>
          {ORDEM_DOS_DIAS.map((dia) => {
            const nome = DIAS[dia]!;
            const [t1, t2] = doDia(dia);
            const aberto = t1 !== undefined;
            return (
              <div
                key={dia}
                className={`grid gap-3 rounded-2xl p-3 sm:grid-cols-[8.5rem_1fr_1fr] sm:items-center sm:gap-4 ${aberto ? "border border-line bg-white" : "border border-line-soft bg-surface-subtle"}`}
              >
                <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-start sm:gap-1">
                  <span className="font-semibold">{nome}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      aberto ? "bg-accent-soft text-accent" : "border border-line-input bg-white text-subtle"
                    }`}
                  >
                    <span aria-hidden className={`size-1.5 rounded-full ${aberto ? "bg-accent" : "bg-disabled"}`} />
                    {aberto ? "Aberto" : "Fechado"}
                  </span>
                </div>
                <Turno nome={nome} dia={dia} turno={1} faixa={t1} />
                <Turno nome={nome} dia={dia} turno={2} faixa={t2} />
              </div>
            );
          })}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button className="botao">Salvar expediente</button>
            <p className="text-xs text-apagado">Reservas já feitas não mudam.</p>
          </div>
        </form>
      </Cartao>

      <Cartao id="titulo-regras" titulo="Regras da agenda" descricao="Como os horários aparecem para o paciente.">
        <form action={acaoSalvarRegras} className="grid gap-5 sm:grid-cols-2">
          <CampoRegra
            id="intervaloMin"
            rotulo="Horários a cada (min)"
            unidade="min"
            ajuda="De quanto em quanto tempo começa um horário."
            min={5}
            max={120}
            step={5}
            defaultValue={negocio.intervaloMin}
          />
          <CampoRegra
            id="folgaMin"
            rotulo="Folga entre consultas (min)"
            unidade="min"
            ajuda="Tempo livre depois de cada consulta."
            min={0}
            max={120}
            step={5}
            defaultValue={negocio.folgaMin}
          />
          <CampoRegra
            id="antecedenciaHoras"
            rotulo="Antecedência mínima (horas)"
            unidade="h"
            ajuda="Ninguém reserva em cima da hora."
            min={0}
            max={168}
            defaultValue={Math.round(negocio.antecedenciaMin / 60)}
          />
          <CampoRegra
            id="janelaDias"
            rotulo="Agenda aberta por (dias)"
            unidade="dias"
            ajuda="Até quantos dias à frente dá para reservar."
            min={1}
            max={180}
            defaultValue={negocio.janelaDias}
          />
          <div className="sm:col-span-2">
            <label htmlFor="fuso" className="rotulo">
              Fuso horário
            </label>
            <select id="fuso" name="fuso" defaultValue={negocio.fuso} className="campo">
              {[...new Set([negocio.fuso, ...FUSOS])].map((f) => (
                <option key={f} value={f}>
                  {f.replace("America/", "").replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
          <button className="botao justify-self-start">Salvar regras</button>
        </form>
      </Cartao>
    </div>
  );
}
