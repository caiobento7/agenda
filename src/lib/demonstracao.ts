import { eq, gt } from "drizzle-orm";
import { comoNegocio, comoSistema, schema } from "../db/index.ts";
import { cadastrar } from "./conta.ts";
import { diasDaJanela, horariosLivres, type Intervalo } from "./agenda/horarios-livres.ts";

const CLIENTES_DE_EXEMPLO = [
  "Rafael Souza",
  "Bruno Lima",
  "Lucas Martins",
  "Pedro Almeida",
  "Gustavo Rocha",
  "Thiago Costa",
  "Mateus Ribeiro",
  "Diego Araújo",
  "André Nunes",
  "Felipe Carvalho",
];
/** Quais horários livres do dia viram reserva de exemplo (o 3º, o 11º e o 19º, quando existem). */
const POSICOES_NO_DIA = [2, 10, 18];
const DIAS_COM_EXEMPLO = 5;

/**
 * Preenche os próximos dias da demonstração com reservas confirmadas, para o painel não abrir vazio.
 * Usa o mesmo cálculo de horários livres da página pública (expediente, folga e antecedência) e grava
 * direto no banco: não gera Pix nem manda e-mail. Só age se não houver nenhuma reserva futura.
 * Não usa reservas.ts de propósito: o seed roda no Node puro, que não aceita toda sintaxe de TypeScript.
 */
export async function garantirReservasDeExemplo(agora = new Date()): Promise<number> {
  const [negocio] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  if (!negocio) return 0;
  const { futuras, servicos, expediente, bloqueios } = await comoNegocio(negocio.id, async (tx) => ({
    futuras: await tx.select({ id: schema.reservas.id }).from(schema.reservas).where(gt(schema.reservas.inicio, agora)),
    servicos: await tx.select().from(schema.servicos).where(eq(schema.servicos.ativo, true)),
    expediente: await tx
      .select({ diaSemana: schema.expedientes.diaSemana, inicioMin: schema.expedientes.inicioMin, fimMin: schema.expedientes.fimMin })
      .from(schema.expedientes),
    bloqueios: await tx.select({ inicio: schema.bloqueios.inicio, fim: schema.bloqueios.fim }).from(schema.bloqueios).where(gt(schema.bloqueios.fim, agora)),
  }));
  if (futuras.length > 0 || servicos.length === 0) return 0;

  const regras = {
    fuso: negocio.fuso,
    expediente,
    intervaloMin: negocio.intervaloMin,
    folgaMin: negocio.folgaMin,
    antecedenciaMin: negocio.antecedenciaMin,
    janelaDias: negocio.janelaDias,
  };
  const ocupados: Intervalo[] = [...bloqueios];
  const diasAbertos = diasDaJanela(regras, agora)
    .filter((d) => d.aberto)
    .slice(0, DIAS_COM_EXEMPLO);
  let criadas = 0;
  for (const [i, dia] of diasAbertos.entries()) {
    for (const [j, posicao] of POSICOES_NO_DIA.entries()) {
      const servico = servicos[(i + j) % servicos.length]!;
      const livres = horariosLivres({ ...regras, data: dia.data, duracaoMin: servico.duracaoMin, ocupados, agora });
      const horario = livres[posicao];
      if (!horario) continue;
      ocupados.push({ inicio: horario.inicio, fim: horario.ocupadoAte });
      const nome = CLIENTES_DE_EXEMPLO[criadas % CLIENTES_DE_EXEMPLO.length]!;
      await comoNegocio(negocio.id, (tx) =>
        tx.insert(schema.reservas).values({
          negocioId: negocio.id,
          servicoId: servico.id,
          clienteNome: nome,
          clienteEmail: `${nome.split(" ")[0]!.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "")}${criadas}@example.com`,
          clienteTelefone: "(21) 99999-0000",
          inicio: horario.inicio,
          fim: horario.fim,
          ocupadoAte: horario.ocupadoAte,
          status: "confirmada",
          sinalCentavos: servico.sinalCentavos,
          confirmadaEm: agora,
        }),
      );
      criadas++;
    }
  }
  return criadas;
}

/** Conta de demonstração. A senha é pública de propósito: está no README. */
export const DEMO = {
  email: "demo@agenda.dev",
  senha: "demonstracao",
  slug: "studio-exemplo",
};

/** Cria o "Studio Exemplo" com três serviços, se ainda não existir. Pode rodar quantas vezes quiser. */
export async function garantirDemonstracao(): Promise<"criado" | "ja_existia"> {
  const [existente] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  if (existente) return "ja_existia";

  const r = await cadastrar({ nome: "Demonstração", email: DEMO.email, senha: DEMO.senha, nomeNegocio: "Studio Exemplo", slug: DEMO.slug });
  if (!r.ok) throw new Error(r.erro);
  const [negocio] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  await comoNegocio(negocio.id, (tx) =>
    tx.insert(schema.servicos).values([
      { negocioId: negocio.id, nome: "Corte", duracaoMin: 45, precoCentavos: 6000, sinalCentavos: 2000 },
      { negocioId: negocio.id, nome: "Corte + barba", duracaoMin: 75, precoCentavos: 9000, sinalCentavos: 3000 },
      { negocioId: negocio.id, nome: "Barba", duracaoMin: 30, precoCentavos: 4000, sinalCentavos: 0 },
    ]),
  );
  await comoNegocio(negocio.id, (tx) => tx.update(schema.negocios).set({ folgaMin: 10 }).where(eq(schema.negocios.id, negocio.id)));
  return "criado";
}
