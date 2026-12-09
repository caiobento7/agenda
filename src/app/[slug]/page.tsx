import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CabecalhoNegocio, CartaoHorario, IconeCadeado, MapaLoja, SeloMarcai } from "@/components/negocio";
import { Aviso } from "@/components/ui";
import { horarioDeFuncionamento } from "@/lib/agenda/horario-de-funcionamento";
import { contatoDaLoja } from "@/lib/contato";
import { formatarReais } from "@/lib/dinheiro";
import { agendaPublica, negocioPorSlug, PRAZO_PIX_MIN } from "@/lib/reservas";
import { formatarDataLonga, formatarHora, instanteLocal, partesLocais } from "@/lib/tempo";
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
  const { negocio, servicos, dias, servico, data, horarios, expediente } = agenda;
  const horario = horarios.find((h) => h.inicio.toISOString() === escolha.hora) ?? null;
  const fuso = negocio.fuso;
  const funcionamento = horarioDeFuncionamento(expediente, partesLocais(new Date(), fuso).diaSemana);
  // Cada escolha leva à próxima etapa: a âncora rola a página até ela.
  const link = (q: Record<string, string>, ancora: string) => `/${slug}?${new URLSearchParams(q)}#${ancora}`;
  const diaPorExtenso = data ? formatarDataLonga(instanteLocal(data, 12 * 60, fuso)!, fuso) : null;
  const faixaHorario = horario ? `${formatarHora(horario.inicio, fuso)} às ${formatarHora(horario.fim, fuso)}` : null;
  const resumo = { negocio: negocio.nome, servico, dia: diaPorExtenso, horario: faixaHorario };
  const comRodape = !!servico && !horario;
  const contato = contatoDaLoja(slug);

  return (
    <div className={`min-h-dvh bg-fundo ${comRodape ? "pb-20 lg:pb-0" : ""}`}>
      <CabecalhoNegocio nome={negocio.nome} slug={slug} subtitulo="Escolha a consulta e o horário. Leva menos de um minuto." contato={contato} />

      <div className="sticky top-0 z-20 border-b border-line bg-page/95 backdrop-blur">
        <div className="mx-auto flex max-w-[90rem] items-center gap-6 px-4 py-3.5 sm:px-8">
          <Etapas feitas={[!!servico, !!data, !!horario, false]} />
          <span className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-apagado lg:inline-flex">
            <IconeCadeado />
            Agendamento seguro
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-[90rem] gap-5 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:py-8">
        <main className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
          {escolha.erro && <Aviso>{escolha.erro}</Aviso>}

          <Passo titulo="Consulta" id="passo-servico" detalhe={servico ? null : "O que você quer agendar?"}>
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
            <Passo titulo="Horário" id="passo-horario" detalhe={`${servico.nome}, ${servico.duracaoMin} min`}>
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
                <div className="grid gap-3 xl:grid-cols-3">
                  <div>
                    <label htmlFor="nome" className="rotulo">
                      Nome
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      className="campo !py-3"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="rotulo">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="campo !py-3"
                      placeholder="voce@exemplo.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefone" className="rotulo">
                      WhatsApp <span className="font-normal text-apagado">(opcional)</span>
                    </label>
                    <input id="telefone" name="telefone" type="tel" autoComplete="tel" className="campo !py-3" placeholder="(21) 99999-0000" />
                  </div>
                </div>
                <button type="submit" className={`${servico.sinalCentavos > 0 ? "botao-pix" : "botao"} mt-2 min-h-12 w-full text-base`}>
                  {servico.sinalCentavos > 0 ? `Reservar e pagar sinal de ${formatarReais(servico.sinalCentavos)}` : "Confirmar reserva"}
                </button>
                <p className="text-center text-xs text-apagado">
                  {servico.sinalCentavos > 0
                    ? `O horário fica guardado por ${PRAZO_PIX_MIN} minutos enquanto você paga o Pix. O restante é pago no consultório.`
                    : "Você recebe a confirmação por e-mail na hora."}
                </p>
              </form>
            </Passo>
          )}
        </main>

        <div className="grid gap-4 lg:sticky lg:top-24">
          <ResumoLateral {...resumo} />
          <CartaoHorario linhas={funcionamento} />
          {contato && (
            <div id="mapa-loja" className="scroll-mt-24 lg:hidden">
              <MapaLoja contato={contato} />
            </div>
          )}
        </div>
      </div>

      <SeloMarcai />
      {comRodape && <ResumoRodape {...resumo} />}
    </div>
  );
}
