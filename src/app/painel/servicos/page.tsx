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
    { n: 1, texto: "Cadastre as consultas" },
    { n: 2, texto: "Confira o expediente", href: "/painel/expediente" },
    { n: 3, texto: "Divulgue seu link", href: "/painel" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <p role="status" className="text-lg font-semibold">
        Agenda criada! Cadastre suas consultas e confira o expediente.
      </p>
      <ol className="mt-4 flex flex-wrap gap-2 text-sm">
        {passos.map((p) => {
          const conteudo = (
            <>
              <span className="grid size-6 place-items-center rounded-full bg-surface-muted text-xs font-semibold text-avatar-fg">{p.n}</span>
              {p.texto}
            </>
          );
          return (
            <li key={p.n}>
              {p.href ? (
                <Link
                  href={p.href}
                  className="flex min-h-9 items-center gap-2 rounded-full border border-line-input py-1 pl-1 pr-3 font-medium transition hover:border-line-strong"
                >
                  {conteudo}
                </Link>
              ) : (
                <span className="flex min-h-9 items-center gap-2 rounded-full border border-line-input py-1 pl-1 pr-3 font-medium">{conteudo}</span>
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
    return <span className="pilula bg-surface-muted text-muted">Confirma na hora</span>;
  }
  return (
    <span className="pilula bg-accent-soft text-accent">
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
      className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border bg-white px-5 py-4 transition ${
        emEdicao ? "border-accent ring-[0.5px] ring-accent" : "border-line"
      }`}
    >
      <div
        className={`grid size-[52px] shrink-0 place-content-center rounded-lg bg-surface-muted text-center leading-none ${s.ativo ? "" : "text-subtle"}`}
      >
        <span className="text-base font-semibold tabular-nums">{s.duracaoMin}</span>
        <span className="mt-0.5 text-[11px] text-muted">min</span>
      </div>
      <div className="min-w-0 flex-1 basis-40">
        <p className="flex items-center gap-2">
          <span className={`truncate font-semibold ${s.ativo ? "" : "text-subtle"}`}>{s.nome}</span>
          {!s.ativo && <span className="pilula shrink-0 bg-warning-bg text-warning-fg">Pausada</span>}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span className="font-semibold tabular-nums">{formatarReais(s.precoCentavos)}</span>
          <SeloSinal centavos={s.sinalCentavos} />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Link href={`/painel/servicos?editar=${s.id}`} className="botao-pequeno">
          Editar
        </Link>
        <form action={acaoAlternarServico}>
          <input type="hidden" name="id" value={s.id} />
          <input type="hidden" name="ativo" value={s.ativo ? "0" : "1"} />
          <button className="botao-pequeno">{s.ativo ? "Pausar" : "Reativar"}</button>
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
      <CabecalhoPagina titulo="Consultas" descricao="O que aparece na sua página, com duração, preço e sinal Pix.">
        {servicos.length > 0 && (
          <p className="rounded-full bg-white px-3 py-1.5 text-sm text-apagado ring-1 ring-linha">
            <strong className="font-semibold text-tinta">{ativos}</strong> {ativos === 1 ? "ativa" : "ativas"} de {servicos.length}
          </p>
        )}
      </CabecalhoPagina>

      {q.novo && <BoasVindas />}
      <Avisos ok={q.ok} erro={q.erro} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section aria-label="Suas consultas" className="min-w-0">
          {servicos.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-linha px-6 py-12 text-center">
              <p className="font-titulo text-lg font-bold">Nenhuma consulta ainda</p>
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
          titulo={editando ? `Editar ${editando.nome}` : "Nova consulta"}
          descricao={editando ? "As mudanças valem para as próximas reservas." : "Preencha e ela já aparece na sua página."}
          className="lg:sticky lg:top-8"
        >
          <form key={editando?.id ?? "novo"} action={acaoSalvarServico} className="grid gap-4">
            {editando && <input type="hidden" name="id" value={editando.id} />}
            <div>
              <label htmlFor="nome" className="rotulo">
                Nome
              </label>
              <input id="nome" name="nome" required defaultValue={editando?.nome} className="campo" placeholder="Primeira consulta" />
            </div>
            <div>
              <label htmlFor="duracaoMin" className="rotulo">
                Duração (minutos)
              </label>
              <CampoComUnidade unidade="min">
                <input
                  id="duracaoMin"
                  name="duracaoMin"
                  type="number"
                  min={5}
                  max={600}
                  step={5}
                  required
                  defaultValue={editando?.duracaoMin ?? 45}
                  className="campo"
                />
              </CampoComUnidade>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="preco" className="rotulo">
                  Preço (R$)
                </label>
                <CampoComUnidade unidade="R$" lado="inicio">
                  <input
                    id="preco"
                    name="preco"
                    inputMode="decimal"
                    required
                    defaultValue={editando ? reais(editando.precoCentavos) : ""}
                    className="campo"
                    placeholder="60,00"
                  />
                </CampoComUnidade>
              </div>
              <div>
                <label htmlFor="sinal" className="rotulo">
                  Sinal Pix (R$)
                </label>
                <CampoComUnidade unidade="R$" lado="inicio">
                  <input
                    id="sinal"
                    name="sinal"
                    inputMode="decimal"
                    defaultValue={editando ? reais(editando.sinalCentavos) : ""}
                    className="campo"
                    placeholder="20,00"
                  />
                </CampoComUnidade>
              </div>
            </div>
            <p className="flex gap-2 rounded-lg bg-accent-soft p-3 text-xs leading-relaxed text-success-fg">
              <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 size-3.5 shrink-0" fill="currentColor">
                <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" />
              </svg>
              <span>O sinal é pago via Pix na hora de reservar e segura o horário. Sem sinal, a reserva é confirmada na hora.</span>
            </p>
            <button className="botao w-full !py-3">{editando ? "Salvar" : "Adicionar consulta"}</button>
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
