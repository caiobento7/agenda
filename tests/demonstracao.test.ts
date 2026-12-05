import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { comoSistema, schema } from "../src/db/index.ts";
import { DEMO, garantirDemonstracao, garantirReservasDeExemplo } from "../src/lib/demonstracao.ts";
import { partesLocais } from "../src/lib/tempo.ts";
import { as, bancoLimpo, TERCA } from "./ajuda.ts";

const FUSO = "America/Sao_Paulo";
/** Terça às 15h: dia aberto, com metade do expediente já passado. */
const AGORA = as("15:00");
const HOJE = TERCA;

async function reservasDaDemo() {
  return comoSistema(async (tx) => {
    const [negocio] = await tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug));
    return tx.select().from(schema.reservas).where(eq(schema.reservas.negocioId, negocio!.id));
  });
}

function contarPorDia(reservas: { inicio: Date }[]) {
  const mapa = new Map<string, number>();
  for (const r of reservas) {
    const dia = partesLocais(r.inicio, FUSO).data;
    mapa.set(dia, (mapa.get(dia) ?? 0) + 1);
  }
  return mapa;
}

beforeEach(async () => {
  await bancoLimpo();
  await garantirDemonstracao();
});

describe("reservas de exemplo da demonstração", () => {
  it("preenche o dia de hoje, inclusive os horários que já passaram, e os próximos dias abertos", async () => {
    const criadas = await garantirReservasDeExemplo(AGORA);

    const reservas = await reservasDaDemo();
    const porDia = contarPorDia(reservas);
    expect(criadas).toBe(reservas.length);
    expect(porDia.get(HOJE)).toBeGreaterThan(0);
    expect(reservas.some((r) => r.inicio < AGORA)).toBe(true);
    expect(porDia.size).toBeGreaterThan(1);
    expect(reservas.every((r) => r.status === "confirmada")).toBe(true);
  });

  it("não duplica: rodar de novo no mesmo dia não cria nada", async () => {
    await garantirReservasDeExemplo(AGORA);
    const antes = (await reservasDaDemo()).length;

    const criadas = await garantirReservasDeExemplo(AGORA);

    expect(criadas).toBe(0);
    expect((await reservasDaDemo()).length).toBe(antes);
  });

  it("no dia seguinte completa só os dias que ficaram vazios", async () => {
    await garantirReservasDeExemplo(AGORA);
    const antes = contarPorDia(await reservasDaDemo());
    const amanha = new Date(AGORA.getTime() + 24 * 60 * 60 * 1000);

    const criadas = await garantirReservasDeExemplo(amanha);

    const depois = contarPorDia(await reservasDaDemo());
    for (const [dia, total] of antes) expect(depois.get(dia)).toBe(total);
    expect(criadas).toBeGreaterThan(0);
    expect(depois.size).toBeGreaterThan(antes.size);
  });
});
