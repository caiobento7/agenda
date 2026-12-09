type Faixa = { diaSemana: number; inicioMin: number; fimMin: number };

export type LinhaHorario = {
  /** "Terça a sexta", "Sexta e sábado", "Domingo". */
  dias: string;
  /** "9h às 12h e 13h às 19h", ou null quando fecha. */
  horas: string | null;
  /** O grupo inclui o dia de hoje. */
  hoje: boolean;
};

const NOMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
/** Placa de loja começa na segunda. */
const ORDEM = [1, 2, 3, 4, 5, 6, 0];

function horaCurta(minutos: number) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}

function horasDoDia(expediente: readonly Faixa[], dia: number): string | null {
  const faixas = expediente.filter((f) => f.diaSemana === dia).sort((a, b) => a.inicioMin - b.inicioMin);
  if (faixas.length === 0) return null;
  return faixas.map((f) => `${horaCurta(f.inicioMin)} às ${horaCurta(f.fimMin)}`).join(" e ");
}

function nomeDoGrupo(dias: number[]) {
  const primeiro = NOMES[dias[0]!]!;
  if (dias.length === 1) return primeiro;
  const ultimo = NOMES[dias[dias.length - 1]!]!.toLowerCase();
  return `${primeiro} ${dias.length === 2 ? "e" : "a"} ${ultimo}`;
}

/**
 * O expediente semanal escrito como na placa da porta: de segunda a domingo, juntando os dias
 * seguidos que têm o mesmo horário.
 */
export function horarioDeFuncionamento(expediente: readonly Faixa[], diaDeHoje: number): LinhaHorario[] {
  const grupos: { dias: number[]; horas: string | null }[] = [];
  for (const dia of ORDEM) {
    const horas = horasDoDia(expediente, dia);
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.horas === horas) ultimo.dias.push(dia);
    else grupos.push({ dias: [dia], horas });
  }
  return grupos.map((g) => ({
    dias: nomeDoGrupo(g.dias),
    horas: g.horas,
    hoje: g.dias.includes(diaDeHoje),
  }));
}
