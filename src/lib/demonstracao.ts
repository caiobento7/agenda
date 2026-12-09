import { and, eq, gt, gte } from "drizzle-orm";
import { comoNegocio, comoSistema, schema } from "../db/index.ts";
import { cadastrar } from "./conta.ts";
import { diasDaJanela, horariosLivres, type Intervalo } from "./agenda/horarios-livres.ts";
import { instanteLocal, partesLocais } from "./tempo.ts";

const CLIENTES_DE_EXEMPLO = [
  "Mariana Costa",
  "Paulo Rocha",
  "Júlia Fernandes",
  "Lucas Martins",
  "Beatriz Lima",
  "Pedro Almeida",
  "Camila Ribeiro",
  "Rafael Nunes",
  "Ana Clara Souza",
  "Diego Araújo",
];
/** Quais horários livres do dia viram reserva de exemplo: cinco por dia, espalhados entre manhã e tarde. */
const POSICOES_NO_DIA = [1, 5, 9, 13, 17];
/** Hoje e os próximos dias abertos que ganham exemplos. */
const DIAS_COM_EXEMPLO = 6;

/**
 * Preenche hoje e os próximos dias abertos da demonstração com reservas confirmadas, para o painel abrir cheio.
 * Hoje conta desde a meia-noite, então entram também os atendimentos que já passaram. Só preenche dia que
 * ainda não tem nenhuma reserva: pode rodar a cada login sem duplicar nada.
 * Usa o mesmo cálculo de horários livres da página pública (expediente e folga) e grava direto no banco:
 * não gera Pix nem manda e-mail.
 * Não usa reservas.ts de propósito: o seed roda no Node puro, que não aceita toda sintaxe de TypeScript.
 */
export async function garantirReservasDeExemplo(agora = new Date()): Promise<number> {
  const [negocio] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  if (!negocio) return 0;
  const inicioDeHoje = instanteLocal(partesLocais(agora, negocio.fuso).data, 0, negocio.fuso) ?? agora;
  const { existentes, servicos, expediente, bloqueios } = await comoNegocio(negocio.id, async (tx) => ({
    existentes: await tx.select({ inicio: schema.reservas.inicio }).from(schema.reservas).where(gte(schema.reservas.inicio, inicioDeHoje)),
    servicos: await tx.select().from(schema.servicos).where(eq(schema.servicos.ativo, true)),
    expediente: await tx
      .select({ diaSemana: schema.expedientes.diaSemana, inicioMin: schema.expedientes.inicioMin, fimMin: schema.expedientes.fimMin })
      .from(schema.expedientes),
    bloqueios: await tx
      .select({ inicio: schema.bloqueios.inicio, fim: schema.bloqueios.fim })
      .from(schema.bloqueios)
      .where(gt(schema.bloqueios.fim, inicioDeHoje)),
  }));
  if (servicos.length === 0) return 0;
  const diasComReserva = new Set(existentes.map((r) => partesLocais(r.inicio, negocio.fuso).data));

  const regras = {
    fuso: negocio.fuso,
    expediente,
    intervaloMin: negocio.intervaloMin,
    folgaMin: negocio.folgaMin,
    antecedenciaMin: negocio.antecedenciaMin,
    janelaDias: negocio.janelaDias,
  };
  const ocupados: Intervalo[] = [...bloqueios];
  const diasVazios = diasDaJanela(regras, inicioDeHoje)
    .filter((d) => d.aberto)
    .slice(0, DIAS_COM_EXEMPLO)
    .filter((d) => !diasComReserva.has(d.data));
  let criadas = 0;
  for (const [i, dia] of diasVazios.entries()) {
    for (const [j, posicao] of POSICOES_NO_DIA.entries()) {
      const servico = servicos[(i + j) % servicos.length]!;
      const livres = horariosLivres({ ...regras, data: dia.data, duracaoMin: servico.duracaoMin, ocupados, agora: inicioDeHoje, antecedenciaMin: 0 });
      const horario = livres[posicao];
      if (!horario) continue;
      ocupados.push({ inicio: horario.inicio, fim: horario.ocupadoAte });
      const nome = CLIENTES_DE_EXEMPLO[criadas % CLIENTES_DE_EXEMPLO.length]!;
      await comoNegocio(negocio.id, (tx) =>
        tx.insert(schema.reservas).values({
          negocioId: negocio.id,
          servicoId: servico.id,
          clienteNome: nome,
          clienteEmail: `${nome
            .split(" ")[0]!
            .toLowerCase()
            .normalize("NFD")
            .replace(/[^a-z]/g, "")}${criadas}@example.com`,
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
  slug: "consultorio-exemplo",
};

const NOME_DEMO = "Consultório Exemplo";

/** Endereço da demonstração quando ela era uma barbearia. Bancos antigos ainda têm a agenda com ele. */
const SLUG_ANTIGO_DEMO = "studio-exemplo";

/** As consultas da demonstração, na ordem da prancheta. */
const CONSULTAS_DEMO = [
  { nome: "Primeira consulta", duracaoMin: 50, precoCentavos: 20000, sinalCentavos: 5000 },
  { nome: "Retorno", duracaoMin: 30, precoCentavos: 12000, sinalCentavos: 0 },
  { nome: "Consulta online", duracaoMin: 50, precoCentavos: 18000, sinalCentavos: 5000 },
];

/** Qual serviço da barbearia antiga cada consulta substitui. */
const SERVICO_ANTIGO: Record<string, string> = { "Primeira consulta": "Corte", Retorno: "Barba", "Consulta online": "Corte + barba" };

/**
 * Transforma a barbearia antiga da demonstração no consultório, sem apagar nada: troca nome e endereço
 * e renomeia os serviços. As reservas que já existiam continuam ligadas a eles.
 * Só mexe na agenda se ela for da conta de demonstração.
 */
async function converterDemonstracaoAntiga(): Promise<boolean> {
  const [antiga] = await comoSistema((tx) =>
    tx
      .select({ id: schema.negocios.id })
      .from(schema.negocios)
      .innerJoin(schema.usuarios, eq(schema.usuarios.id, schema.negocios.donoId))
      .where(and(eq(schema.negocios.slug, SLUG_ANTIGO_DEMO), eq(schema.usuarios.email, DEMO.email))),
  );
  if (!antiga) return false;
  await comoNegocio(antiga.id, async (tx) => {
    await tx.update(schema.negocios).set({ nome: NOME_DEMO, slug: DEMO.slug }).where(eq(schema.negocios.id, antiga.id));
    for (const consulta of CONSULTAS_DEMO) {
      await tx
        .update(schema.servicos)
        .set(consulta)
        .where(and(eq(schema.servicos.negocioId, antiga.id), eq(schema.servicos.nome, SERVICO_ANTIGO[consulta.nome]!)));
    }
  });
  return true;
}

/** Cria o "Consultório Exemplo" com três consultas, se ainda não existir. Pode rodar quantas vezes quiser. */
export async function garantirDemonstracao(): Promise<"criado" | "convertido" | "ja_existia"> {
  const [existente] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  if (existente) return "ja_existia";
  if (await converterDemonstracaoAntiga()) return "convertido";

  const r = await cadastrar({ nome: "Demonstração", email: DEMO.email, senha: DEMO.senha, nomeNegocio: NOME_DEMO, slug: DEMO.slug });
  if (!r.ok) throw new Error(r.erro);
  const [negocio] = await comoSistema((tx) => tx.select().from(schema.negocios).where(eq(schema.negocios.slug, DEMO.slug)));
  await comoNegocio(negocio.id, (tx) =>
    tx.insert(schema.servicos).values(CONSULTAS_DEMO.map((consulta) => ({ ...consulta, negocioId: negocio.id }))),
  );
  await comoNegocio(negocio.id, (tx) => tx.update(schema.negocios).set({ folgaMin: 10 }).where(eq(schema.negocios.id, negocio.id)));
  return "criado";
}
