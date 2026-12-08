import { Beneficios, ChamadaDemo, ComoFunciona, Gestao, Numeros, Rodape, SecaoIA, Segmentos } from "./_inicio/secoes";
import { Navegacao, Topo } from "./_inicio/topo";

export default function Inicio() {
  return (
    <div className="min-h-dvh bg-white">
      <Navegacao />
      <Topo />
      <main>
        <Segmentos />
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
