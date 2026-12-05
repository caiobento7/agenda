import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui";
import { exigirConta } from "@/lib/sessao";
import { acaoSair } from "../acesso/acoes";
import { NavInferior, NavLateral } from "./nav";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Painel", robots: { index: false } };

function iniciais(nome: string) {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

function IconeSair() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" />
    </svg>
  );
}

export default async function LayoutPainel({ children }: { children: React.ReactNode }) {
  const { negocio, usuario } = await exigirConta();
  const pagina = `/${negocio.slug}`;

  return (
    <div className="min-h-dvh bg-fundo lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-linha bg-white px-4 py-5 lg:flex">
        <div className="px-2">
          <Logo href="/painel" />
        </div>

        <div className="faixa-marca relative mt-6 overflow-hidden rounded-2xl p-4 text-sobre-marca">
          <div aria-hidden className="absolute -right-6 -top-6 size-20 rounded-full bg-white/10" />
          <div className="relative flex items-center gap-3">
            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/20 font-titulo text-sm font-extrabold">
              {iniciais(negocio.nome)}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sobre-marca/70">Seu negócio</p>
              <p className="truncate text-base font-extrabold">{negocio.nome}</p>
            </div>
          </div>
          <Link
            href={pagina}
            target="_blank"
            className="relative mt-4 flex items-center justify-between rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold transition hover:bg-white/25"
          >
            <span className="truncate font-mono">{pagina}</span>
            <span aria-hidden>↗</span>
          </Link>
        </div>

        <p className="mb-2 mt-7 px-3 text-[11px] font-semibold uppercase tracking-wider text-apagado">Menu</p>
        <NavLateral />

        <div className="mt-auto flex items-center gap-3 border-t border-linha px-2 pt-4">
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-marca-suave text-xs font-bold text-marca-forte">
            {iniciais(usuario.nome)}
          </span>
          <p className="min-w-0 flex-1 truncate text-sm font-semibold">{usuario.nome}</p>
          <form action={acaoSair}>
            <button title="Sair" className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-apagado transition hover:bg-fundo hover:text-rose-700">
              <IconeSair />
              Sair
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-linha bg-white/90 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Link href="/painel" className="flex min-w-0 items-center gap-2.5">
              <span aria-hidden className="faixa-marca grid size-9 shrink-0 place-items-center rounded-xl font-titulo text-xs font-extrabold text-sobre-marca">
                {iniciais(negocio.nome)}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-extrabold leading-tight">{negocio.nome}</span>
                <span className="block text-xs text-apagado">Painel</span>
              </span>
            </Link>
            <div className="flex shrink-0 items-center gap-1">
              <Link href={pagina} target="_blank" className="rounded-full bg-marca-suave px-3 py-1.5 text-xs font-semibold text-marca-forte">
                Minha página ↗
              </Link>
              <form action={acaoSair}>
                <button aria-label="Sair" className="grid size-9 place-items-center rounded-full text-apagado transition hover:bg-fundo hover:text-rose-700">
                  <IconeSair />
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">{children}</main>
      </div>

      <NavInferior />
    </div>
  );
}
