"use client";

import { useState } from "react";

/** Botão que copia o link da página pública e avisa por dois segundos. */
export function CopiarLink({ url }: { url: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      className="botao w-full"
      onClick={async () => {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      }}
    >
      {copiado ? "Link copiado!" : "Copiar link"}
    </button>
  );
}
