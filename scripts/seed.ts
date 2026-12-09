import { garantirDemonstracao, garantirReservasDeExemplo, DEMO } from "../src/lib/demonstracao.ts";

const resultado = await garantirDemonstracao();
const MENSAGENS = {
  criado: `Demonstração criada: /${DEMO.slug} (painel: ${DEMO.email} / ${DEMO.senha})`,
  convertido: `A demonstração antiga virou o Consultório Exemplo: /${DEMO.slug}`,
  ja_existia: `A demonstração já existia: /${DEMO.slug}`,
};
console.log(MENSAGENS[resultado]);
const exemplos = await garantirReservasDeExemplo();
if (exemplos > 0) console.log(`${exemplos} reservas de exemplo criadas para o painel.`);
process.exit(0);
