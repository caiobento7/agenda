import type { Metadata } from "next";
import Link from "next/link";
import { Iniciais, Logo } from "@/components/ui";
import { exigirConta } from "@/lib/sessao";
import { acaoSair } from "../acesso/acoes";
import { NavInferior, NavLateral } from "./nav";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Painel", robots: { index: false } };

function IconeSair() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" />
    </svg>
  );
}

function IconeAbrir() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

const ITEM_RODAPE =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default async function LayoutPainel({ children }: { children: React.ReactNode }) {
  const { negocio, usuario } = await exigirConta();
  const pagina = `/${negocio.slug}`;

  return (
    <div className="min-h-dvh bg-page lg:grid lg:grid-cols-[13.75rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r border-line bg-white px-4 py-6 lg:flex">
        <div className="px-2">
          <Logo href="/painel" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
          <Iniciais nome={negocio.nome} className="size-[34px] text-xs" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{negocio.nome}</p>
            <p className="truncate text-xs text-subtle">{usuario.nome}</p>
          </div>
        </div>

        <NavLateral />

        <div className="mt-auto grid gap-1 border-t border-line pt-4">
          <Link href={pagina} target="_blank" className={ITEM_RODAPE}>
            <IconeAbrir />
            Minha página ↗
          </Link>
          <form action={acaoSair}>
            <button className={`${ITEM_RODAPE} hover:text-danger-fg`}>
              <IconeSair />
              Sair
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-line bg-white lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Link href="/painel" className="flex min-w-0 items-center gap-2.5">
              <Iniciais nome={negocio.nome} className="size-9 text-xs" />
              <span className="min-w-0">
                <span className="block truncate font-semibold leading-tight">{negocio.nome}</span>
                <span className="block text-xs text-subtle">Painel</span>
              </span>
            </Link>
            <div className="flex shrink-0 items-center gap-1">
              <Link href={pagina} target="_blank" className="botao-pequeno">
                Minha página ↗
              </Link>
              <form action={acaoSair}>
                <button
                  aria-label="Sair"
                  className="grid size-11 place-items-center rounded-full text-muted transition hover:bg-surface-subtle hover:text-danger-fg"
                >
                  <IconeSair />
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10">{children}</main>
      </div>

      <NavInferior />
    </div>
  );
}
