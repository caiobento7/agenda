import { garantirDemonstracao, garantirReservasDeExemplo, DEMO } from "../src/lib/demonstracao.ts";

const resultado = await garantirDemonstracao();
console.log(
  resultado === "criado"
    ? `Demonstração criada: /${DEMO.slug} (painel: ${DEMO.email} / ${DEMO.senha})`
    : `A demonstração já existia: /${DEMO.slug}`,
);
const exemplos = await garantirReservasDeExemplo();
if (exemplos > 0) console.log(`${exemplos} reservas de exemplo criadas para o painel.`);
process.exit(0);
