import Link from "next/link";
import { formatarReais } from "@/lib/dinheiro";
import { servicosDoNegocio } from "@/lib/painel";
import { exigirConta } from "@/lib/sessao";
import { acaoAlternarServico, acaoSalvarServico } from "../acoes";
import { Avisos, CabecalhoPagina, CampoComUnidade, Cartao } from "../componentes";

type Props = { searchParams: Promise<{ ok?: string; erro?: string; novo?: string; editar?: string }> };
type Servico = Awaited<ReturnType<typeof servicosDoNegocio>>[number];

const reais = (centavos: number) => (centavos / 100).toFixed(2).replace(".", ",");

function BoasVindas() {
  const passos = [
    { n: 1, texto: "Cadastre os serviços" },
    { n: 2, texto: "Confira o expediente", href: "/painel/expediente" },
    { n: 3, texto: "Divulgue seu link", href: "/painel" },
  ];
  return (
    <div className="faixa-marca relative overflow-hidden rounded-3xl p-5 text-sobre-marca sm:p-6">
      <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
      <p role="status" className="relative font-titulo text-lg font-bold">
        Agenda criada! Cadastre seus serviços e confira o expediente.
      </p>
      <ol className="relative mt-4 flex flex-wrap gap-2 text-sm">
        {passos.map((p) => {
          const conteudo = (
            <>
              <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] font-bold text-marca-forte">{p.n}</span>
              {p.texto}
            </>
          );
          return (
            <li key={p.n}>
              {p.href ? (
                <Link href={p.href} className="flex items-center gap-2 rounded-full bg-white/15 py-1.5 pl-1.5 pr-3 font-semibold transition hover:bg-white/25">
                  {conteudo}
                </Link>
              ) : (
                <span className="flex items-center gap-2 rounded-full bg-white/15 py-1.5 pl-1.5 pr-3 font-semibold">{conteudo}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function SeloSinal({ centavos }: { centavos: number }) {
  if (centavos <= 0) {
    return <span className="rounded-full bg-fundo px-2 py-0.5 text-xs font-semibold text-apagado ring-1 ring-linha">Confirma na hora</span>;
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-pix-suave px-2 py-0.5 text-xs font-semibold text-pix-forte">
      <svg aria-hidden viewBox="0 0 24 24" className="size-3" fill="currentColor">
        <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" />
      </svg>
      Sinal Pix {formatarReais(centavos)}
    </span>
  );
}

function CartaoServico({ servico: s, emEdicao }: { servico: Servico; emEdicao: boolean }) {
  return (
    <li
      className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-4 transition ${
        emEdicao ? "ring-2 ring-marca" : "ring-1 ring-linha hover:ring-marca/40"
      }`}
    >
      <div
        className={`grid size-14 shrink-0 place-content-center rounded-2xl text-center leading-none ${s.ativo ? "bg-marca-suave text-marca-forte" : "bg-fundo text-apagado"}`}
      >
        <span className="font-titulo text-lg font-extrabold tabular-nums">{s.duracaoMin}</span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase">min</span>
      </div>
      <div className="min-w-0 flex-1 basis-40">
        <p className="flex items-center gap-2">
          <span className={`truncate font-semibold ${s.ativo ? "" : "text-apagado"}`}>{s.nome}</span>
          {!s.ativo && <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">Pausado</span>}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span className="font-titulo font-bold tabular-nums">{formatarReais(s.precoCentavos)}</span>
          <SeloSinal centavos={s.sinalCentavos} />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-1">
        <Link
          href={`/painel/servicos?editar=${s.id}`}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold text-marca-forte transition hover:bg-marca-suave"
        >
          Editar
        </Link>
        <form action={acaoAlternarServico}>
          <input type="hidden" name="id" value={s.id} />
          <input type="hidden" name="ativo" value={s.ativo ? "0" : "1"} />
          <button className="rounded-lg px-3 py-1.5 text-sm font-medium text-apagado transition hover:bg-fundo hover:text-tinta">
            {s.ativo ? "Pausar" : "Reativar"}
          </button>
        </form>
      </div>
    </li>
  );
}

export default async function Servicos({ searchParams }: Props) {
  const { negocio } = await exigirConta();
  const q = await searchParams;
  const servicos = await servicosDoNegocio(negocio.id);
  const editando = servicos.find((s) => s.id === q.editar);
  const ativos = servicos.filter((s) => s.ativo).length;

  return (
    <div className="grid grid-cols-1 gap-6">
      <CabecalhoPagina titulo="Serviços" descricao="O que aparece na sua página, com duração, preço e sinal Pix.">
        {servicos.length > 0 && (
          <p className="rounded-full bg-white px-3 py-1.5 text-sm text-apagado ring-1 ring-linha">
            <strong className="font-semibold text-tinta">{ativos}</strong> {ativos === 1 ? "ativo" : "ativos"} de {servicos.length}
          </p>
        )}
      </CabecalhoPagina>

      {q.novo && <BoasVindas />}
      <Avisos ok={q.ok} erro={q.erro} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section aria-label="Seus serviços" className="min-w-0">
          {servicos.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-linha px-6 py-12 text-center">
              <p className="font-titulo text-lg font-bold">Nenhum serviço ainda</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-apagado">Cadastre o primeiro no formulário: ele aparece na sua página na hora.</p>
            </div>
          ) : (
            <ul className="grid gap-3">
              {servicos.map((s) => (
                <CartaoServico key={s.id} servico={s} emEdicao={s.id === editando?.id} />
              ))}
            </ul>
          )}
        </section>

        <Cartao
          id="titulo-form"
          titulo={editando ? `Editar ${editando.nome}` : "Novo serviço"}
          descricao={editando ? "As mudanças valem para as próximas reservas." : "Preencha e ele já aparece na sua página."}
          className="lg:sticky lg:top-8"
        >
          <form key={editando?.id ?? "novo"} action={acaoSalvarServico} className="grid gap-4">
            {editando && <input type="hidden" name="id" value={editando.id} />}
            <div>
              <label htmlFor="nome" className="rotulo">
                Nome
              </label>
              <input id="nome" name="nome" required defaultValue={editando?.nome} className="campo" placeholder="Corte masculino" />
            </div>
            <div>
              <label htmlFor="duracaoMin" className="rotulo">
                Duração (minutos)
              </label>
              <CampoComUnidade unidade="min">
                <input id="duracaoMin" name="duracaoMin" type="number" min={5} max={600} step={5} required defaultValue={editando?.duracaoMin ?? 45} className="campo" />
              </CampoComUnidade>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="preco" className="rotulo">
                  Preço (R$)
                </label>
                <CampoComUnidade unidade="R$" lado="inicio">
                  <input id="preco" name="preco" inputMode="decimal" required defaultValue={editando ? reais(editando.precoCentavos) : ""} className="campo" placeholder="60,00" />
                </CampoComUnidade>
              </div>
              <div>
                <label htmlFor="sinal" className="rotulo">
                  Sinal Pix (R$)
                </label>
                <CampoComUnidade unidade="R$" lado="inicio">
                  <input id="sinal" name="sinal" inputMode="decimal" defaultValue={editando ? reais(editando.sinalCentavos) : ""} className="campo" placeholder="20,00" />
                </CampoComUnidade>
              </div>
            </div>
            <p className="flex gap-2 rounded-xl bg-pix-suave p-3 text-xs leading-relaxed text-pix-forte">
              <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-3.5 shrink-0" fill="currentColor">
                <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" />
              </svg>
              <span>O sinal é pago via Pix na hora de reservar e segura o horário. Sem sinal, a reserva é confirmada na hora.</span>
            </p>
            <button className="botao w-full !py-3">{editando ? "Salvar" : "Adicionar serviço"}</button>
            {editando && (
              <Link href="/painel/servicos" className="text-center text-sm font-medium text-apagado hover:text-tinta">
                Cancelar edição
              </Link>
            )}
          </form>
        </Cartao>
      </div>
    </div>
  );
}
