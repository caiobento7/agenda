import { describe, expect, it } from "vitest";
import { horarioDeFuncionamento } from "../src/lib/agenda/horario-de-funcionamento.ts";

const h = (hora: number, minuto = 0) => hora * 60 + minuto;

/** Expediente padrão de uma conta nova: terça a sexta em dois turnos, sábado só de manhã. */
const PADRAO = [
  ...[2, 3, 4, 5].flatMap((dia) => [
    { diaSemana: dia, inicioMin: h(9), fimMin: h(12) },
    { diaSemana: dia, inicioMin: h(13), fimMin: h(19) },
  ]),
  { diaSemana: 6, inicioMin: h(9), fimMin: h(14) },
];

describe("horário de funcionamento", () => {
  it("junta dias seguidos com o mesmo horário, começando na segunda", () => {
    expect(horarioDeFuncionamento(PADRAO, 1)).toEqual([
      { dias: "Segunda", horas: null, hoje: true },
      { dias: "Terça a sexta", horas: "9h às 12h e 13h às 19h", hoje: false },
      { dias: "Sábado", horas: "9h às 14h", hoje: false },
      { dias: "Domingo", horas: null, hoje: false },
    ]);
  });

  it("marca como hoje o grupo que contém o dia de hoje", () => {
    const linhas = horarioDeFuncionamento(PADRAO, 4);
    expect(linhas.filter((l) => l.hoje).map((l) => l.dias)).toEqual(["Terça a sexta"]);
  });

  it("escreve os minutos quando a hora não é cheia e ordena as faixas do dia", () => {
    const expediente = [
      { diaSemana: 0, inicioMin: h(14), fimMin: h(18, 30) },
      { diaSemana: 0, inicioMin: h(8, 30), fimMin: h(12) },
    ];
    expect(horarioDeFuncionamento(expediente, 3).at(-1)).toEqual({
      dias: "Domingo",
      horas: "8h30 às 12h e 14h às 18h30",
      hoje: false,
    });
  });

  it("usa 'e' para dois dias seguidos e junta os dias fechados em sequência", () => {
    const expediente = [5, 6].map((dia) => ({
      diaSemana: dia,
      inicioMin: h(10),
      fimMin: h(22),
    }));
    expect(horarioDeFuncionamento(expediente, 0)).toEqual([
      { dias: "Segunda a quinta", horas: null, hoje: false },
      { dias: "Sexta e sábado", horas: "10h às 22h", hoje: false },
      { dias: "Domingo", horas: null, hoje: true },
    ]);
  });

  it("sem expediente, a semana inteira aparece fechada numa linha", () => {
    expect(horarioDeFuncionamento([], 2)).toEqual([{ dias: "Segunda a domingo", horas: null, hoje: true }]);
  });
});
