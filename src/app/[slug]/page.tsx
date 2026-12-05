import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CabecalhoNegocio, RodapeAgenda } from "@/components/negocio";
import { Aviso } from "@/components/ui";
import { formatarReais } from "@/lib/dinheiro";
import { agendaPublica, negocioPorSlug, PRAZO_PIX_MIN } from "@/lib/reservas";
import { formatarDataLonga, formatarHora, instanteLocal } from "@/lib/tempo";
import { reservar } from "./acoes";
import { Etapas, GradeDias, GradeHorarios, ListaServicos, Passo, ResumoLateral, ResumoRodape, ServicoEscolhido } from "./passos";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ servico?: string; data?: string; hora?: string; erro?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const negocio = await negocioPorSlug((await params).slug);
  return { title: negocio ? `Agendar em ${negocio.nome}` : "Agenda não encontrada" };
}

const DIAS_VISIVEIS = 14;

export default async function PaginaPublica({ params, searchParams }: Props) {
  const { slug } = await params;
  const escolha = await searchParams;
  const agenda = await agendaPublica(slug, { servicoId: escolha.servico, data: escolha.data });
  if (!agenda) notFound();
  const { negocio, servicos, dias, servico, data, horarios } = agenda;
  const horario = horarios.find((h) => h.inicio.toISOString() === escolha.hora) ?? null;
  const fuso = negocio.fuso;
  // Cada escolha leva à próxima etapa: a âncora rola a página até ela.
  const link = (q: Record<string, string>, ancora: string) => `/${slug}?${new URLSearchParams(q)}#${ancora}`;
  const diaPorExtenso = data ? formatarDataLonga(instanteLocal(data, 12 * 60, fuso)!, fuso) : null;
  const faixaHorario = horario ? `${formatarHora(horario.inicio, fuso)} às ${formatarHora(horario.fim, fuso)}` : null;
  const resumo = { negocio: negocio.nome, servico, dia: diaPorExtenso, horario: faixaHorario };
  const comRodape = !!servico && !horario;

  return (
    <div className={`min-h-dvh bg-fundo ${comRodape ? "pb-20 lg:pb-0" : ""}`}>
      <CabecalhoNegocio nome={negocio.nome} slug={slug} subtitulo="Agende online em menos de um minuto" />

      <div className="relative mx-auto mt-6 grid max-w-5xl gap-5 px-4 pb-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <main className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
          <Etapas feitas={[!!servico, !!data, !!horario, false]} />
          {escolha.erro && <Aviso>{escolha.erro}</Aviso>}

          <Passo titulo="Serviço" id="passo-servico" detalhe={servico ? null : "O que você quer agendar?"}>
            {servico ? (
              <ServicoEscolhido servico={servico} hrefTrocar={link(data ? { data } : {}, "passo-servico")} />
            ) : (
              <ListaServicos servicos={servicos} hrefDe={(s) => link(data ? { servico: s.id, data } : { servico: s.id }, "passo-dia")} />
            )}
          </Passo>

          {servico && (
            <Passo titulo="Dia" id="passo-dia" detalhe={diaPorExtenso ?? "Escolha um dos próximos dias."}>
              <GradeDias
                dias={dias.slice(0, DIAS_VISIVEIS)}
                escolhido={data}
                fuso={fuso}
                hrefDe={(d) => link({ servico: servico.id, data: d }, "passo-horario")}
              />
            </Passo>
          )}

          {servico && data && (
            <Passo titulo="Horário" id="passo-horario" detalhe={`${servico.nome} · ${servico.duracaoMin} min`}>
              <GradeHorarios
                horarios={horarios}
                escolhido={horario}
                fuso={fuso}
                hrefDe={(h) => link({ servico: servico.id, data, hora: h.inicio.toISOString() }, "passo-dados")}
              />
            </Passo>
          )}

          {servico && data && horario && (
            <Passo
              titulo="Seus dados"
              id="passo-dados"
              detalhe={`${servico.nome}, ${formatarDataLonga(horario.inicio, fuso)}, às ${formatarHora(horario.inicio, fuso)}.`}
            >
              <form action={reservar.bind(null, slug)} className="grid gap-3">
                <input type="hidden" name="servicoId" value={servico.id} />
                <input type="hidden" name="inicio" value={horario.inicio.toISOString()} />
                <input type="hidden" name="data" value={data} />
                <div>
                  <label htmlFor="nome" className="rotulo">
                    Nome
                  </label>
                  <input id="nome" name="nome" required minLength={2} maxLength={80} autoComplete="name" className="campo !py-3" placeholder="Seu nome completo" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="rotulo">
                      E-mail
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="campo !py-3" placeholder="voce@exemplo.com" />
                  </div>
                  <div>
                    <label htmlFor="telefone" className="rotulo">
                      WhatsApp <span className="font-normal text-apagado">(opcional)</span>
                    </label>
                    <input id="telefone" name="telefone" type="tel" autoComplete="tel" className="campo !py-3" placeholder="(21) 99999-0000" />
                  </div>
                </div>
                <button type="submit" className="botao mt-2 w-full !rounded-full !py-3.5 text-base shadow-lg shadow-marca/25">
                  {servico.sinalCentavos > 0 ? `Reservar e pagar sinal de ${formatarReais(servico.sinalCentavos)}` : "Confirmar reserva"}
                </button>
                <p className="text-center text-xs text-apagado">
                  {servico.sinalCentavos > 0
                    ? `O horário fica guardado por ${PRAZO_PIX_MIN} minutos enquanto você paga o Pix. O restante é pago no atendimento.`
                    : "Você recebe a confirmação por e-mail na hora."}
                </p>
              </form>
            </Passo>
          )}
        </main>

        <ResumoLateral {...resumo} />
      </div>

      <RodapeAgenda />
      {comRodape && <ResumoRodape {...resumo} />}
    </div>
  );
}
