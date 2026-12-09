import type { Metadata } from "next";
import { Aviso } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";
import { acaoEntrarDemonstracao } from "../acesso/acoes";
import { BotaoDemonstracao, FormularioEntrar } from "../acesso/formularios";
import { MolduraAcesso } from "../acesso/moldura";

export const metadata: Metadata = { title: "Entrar" };

type Props = { searchParams: Promise<{ demonstracao?: string }> };

const NA_DEMONSTRACAO = ["Agenda de hoje e da semana", "Sinais Pix recebidos", "Consultas e expediente prontos"];

export default async function Entrar({ searchParams }: Props) {
  const { demonstracao } = await searchParams;
  return (
    <MolduraAcesso titulo="Bem-vindo de volta" subtitulo="Entre para ver sua agenda e os sinais recebidos.">
      <FormularioEntrar />
      <section aria-labelledby="titulo-demo" className="mt-8 rounded-2xl bg-fundo p-5 ring-1 ring-linha">
        <p id="titulo-demo" className="font-titulo text-base font-bold">
          Só quer conhecer?
        </p>
        <p className="mt-1 text-sm text-apagado">Entre no Consultório Exemplo, um consultório de mentira com tudo preenchido.</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {NA_DEMONSTRACAO.map((item) => (
            <li key={item} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold ring-1 ring-linha">
              {item}
            </li>
          ))}
        </ul>
        {demonstracao === "indisponivel" && (
          <div className="mt-3">
            <Aviso>A demonstração está fora do ar agora. Tente de novo em instantes.</Aviso>
          </div>
        )}
        <form action={acaoEntrarDemonstracao} className="mt-4">
          <BotaoDemonstracao />
        </form>
        <p className="mt-3 text-xs text-apagado">
          Ou entre com <span className="font-mono text-tinta">{DEMO.email}</span> / <span className="font-mono text-tinta">{DEMO.senha}</span>
        </p>
      </section>
    </MolduraAcesso>
  );
}
