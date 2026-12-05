"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const icones: Record<string, string> = {
  agenda: "M3 9.5h18M8 2.5v4M16 2.5v4M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18V7a2.5 2.5 0 0 1 2.5-2.5Z",
  servicos: "M4 7h16M4 12h16M4 17h10",
  expediente: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  bloqueios: "M5.6 5.6l12.8 12.8M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};

const itens = [
  { href: "/painel", rotulo: "Agenda", icone: icones.agenda },
  { href: "/painel/servicos", rotulo: "Serviços", icone: icones.servicos },
  { href: "/painel/expediente", rotulo: "Expediente", icone: icones.expediente },
  { href: "/painel/bloqueios", rotulo: "Bloqueios", icone: icones.bloqueios },
];

function Icone({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Seções do painel na barra lateral (computador). */
export function NavLateral() {
  const atual = usePathname();
  return (
    <nav aria-label="Seções do painel">
      <ul className="grid gap-1">
        {itens.map((i) => {
          const ativo = atual === i.href;
          return (
            <li key={i.href}>
              <Link
                href={i.href}
                aria-current={ativo ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  ativo ? "bg-marca-suave text-marca-forte" : "text-apagado hover:bg-fundo hover:text-tinta"
                }`}
              >
                <Icone d={i.icone} className="size-[18px]" />
                {i.rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Seções do painel em abas fixas no pé da tela (celular). */
export function NavInferior() {
  const atual = usePathname();
  return (
    <nav
      aria-label="Seções do painel"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-linha bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {itens.map((i) => {
          const ativo = atual === i.href;
          return (
            <li key={i.href}>
              <Link
                href={i.href}
                aria-current={ativo ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-2 text-[11px] font-semibold transition ${ativo ? "text-marca-forte" : "text-apagado"}`}
              >
                <span className={`grid h-7 w-12 place-items-center rounded-full transition ${ativo ? "bg-marca-suave" : ""}`}>
                  <Icone d={i.icone} className="size-5" />
                </span>
                {i.rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
