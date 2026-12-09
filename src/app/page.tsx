import { Beneficios, ChamadaDemo, ComoFunciona, Especialidades, Gestao, Numeros, Rodape, SecaoIA } from "./_inicio/secoes";
import { Navegacao, Topo } from "./_inicio/topo";

export default function Inicio() {
  return (
    <div className="min-h-dvh bg-page">
      <Navegacao />
      <Topo />
      <main>
        <Especialidades />
        <Gestao />
        <Beneficios />
        <Numeros />
        <SecaoIA />
        <ComoFunciona />
        <ChamadaDemo />
      </main>
      <Rodape />
    </div>
  );
}
