import Link from "next/link";
import { IconePix } from "@/components/icones";
import { Logo } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";
import { BENEFICIOS, ESPECIALIDADES, ICONES, NUMEROS, PASSOS } from "./conteudo";
import { ConversaIA, Icone, LinhaPreco, PreviaPainel } from "./ilustracoes";

const TITULO_SECAO = "font-titulo text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]";

function Titulo({ id, children, texto, centro = false }: { id: string; children: React.ReactNode; texto?: string; centro?: boolean }) {
  return (
    <div className={centro ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 id={id} className={TITULO_SECAO}>
        {children}
      </h2>
      {texto && <p className="mt-4 text-lg leading-relaxed text-muted">{texto}</p>}
    </div>
  );
}

function ItemVisto({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <span className="mt-0.5 shrink-0 text-accent">
        <Icone d={ICONES.visto} className="size-[18px]" />
      </span>
      {children}
    </li>
  );
}

export function Especialidades() {
  return (
    <section id="segmentos" className="scroll-mt-20 border-b border-line bg-white" aria-labelledby="titulo-segmentos">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="titulo-segmentos" className={`max-w-lg ${TITULO_SECAO}`}>
            Para quem atende com hora marcada
          </h2>
          <p className="max-w-md leading-relaxed text-muted">
            Cada consultório tem a sua tabela, a duração de cada consulta e o sinal que faz sentido. O Marcaí segue o jeito que você já trabalha.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ESPECIALIDADES.map((e) => (
            <article key={e.nome} className="flex flex-col gap-4 rounded-2xl border border-line bg-page p-6">
              <div className="flex items-center gap-3">
                <Icone d={ICONES[e.icone]} className="size-6 text-ink" />
                <h3 className="text-lg font-semibold">{e.nome}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">{e.texto}</p>
              <div className="rounded-xl border border-line bg-white p-1.5" aria-label={`Exemplo de tabela de consultas: ${e.nome}`} role="group">
                {e.consultas.map(([nome, duracao, preco]) => (
                  <LinhaPreco key={nome} nome={nome} duracao={duracao} preco={preco} />
                ))}
              </div>
              <ul className="grid gap-2 text-sm text-muted">
                {e.itens.map((item) => (
                  <ItemVisto key={item}>{item}</ItemVisto>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const GESTAO = [
  { titulo: "Os números do dia na abertura", texto: "Consultas de hoje, reservas dos próximos 7 dias, sinais recebidos e o que falta receber." },
  { titulo: "A semana em uma fileira", texto: "Toque em um dia e a lista mostra só as consultas dele, com o próximo paciente em destaque." },
  { titulo: "Bloqueios em um clique", texto: "Folga, feriado ou só parte do dia. Os horários somem da sua página na hora." },
  { titulo: "Consultas e expediente", texto: "Preço, duração e sinal por consulta; dois turnos por dia da semana e antecedência mínima." },
  { titulo: "Link e QR Code prontos", texto: "Copie o link para a bio do Instagram ou imprima o QR Code para a recepção." },
];

export function Gestao() {
  return (
    <section id="gestao" className="scroll-mt-20 py-24" aria-labelledby="titulo-gestao">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 lg:grid-cols-[1fr_1.05fr]">
        <PreviaPainel />
        <div>
          <Titulo
            id="titulo-gestao"
            texto="O painel é a sua recepção: abre no celular entre um paciente e outro e mostra o que importa, sem planilha."
          >
            Gestão e controle do seu dia
          </Titulo>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {GESTAO.map((g) => (
              <div key={g.titulo} className="border-l-[3px] border-accent pl-4">
                <dt className="font-semibold">{g.titulo}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{g.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Beneficios() {
  return (
    <section id="recursos" className="scroll-mt-20 border-y border-line bg-white py-24" aria-labelledby="titulo-recursos">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="titulo-recursos" className={`max-w-2xl ${TITULO_SECAO}`}>
          Menos mensagem para responder, mais tempo com o paciente
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {BENEFICIOS.map((b) => (
            <article key={b.titulo} className="flex flex-col gap-3 border-t border-ink pt-5">
              <h3 className="text-lg font-semibold">{b.titulo}</h3>
              <p className="text-sm leading-relaxed text-muted">{b.texto}</p>
              <ul className="mt-1 grid gap-2 text-sm">
                {b.itens.map((item) => (
                  <ItemVisto key={item}>{item}</ItemVisto>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Numeros() {
  return (
    <section className="py-24" aria-labelledby="titulo-numeros">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="titulo-numeros" className="max-w-2xl font-titulo text-2xl font-semibold tracking-[-0.02em] sm:text-[28px]">
          As regras que seguram a sua agenda
        </h2>
        <dl className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {NUMEROS.map((n) => (
            <div key={n.valor} className="flex flex-col-reverse gap-1.5">
              <dd className="max-w-[16rem] text-sm leading-relaxed text-muted">{n.texto}</dd>
              <dt className="font-titulo text-5xl font-semibold leading-none tracking-[-0.03em] text-accent">{n.valor}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const IA_PLANOS = [
  "Responde no WhatsApp a qualquer hora, com os horários livres de verdade.",
  "Manda o Pix do sinal na conversa e confirma quando ele cai.",
  "Usa as mesmas regras da sua agenda: nada fora do expediente.",
  "Passa a conversa para você quando o paciente pede algo que ela não resolve.",
];

export function SecaoIA() {
  return (
    <section id="ia" className="scroll-mt-20 bg-dark-bg text-dark-text" aria-labelledby="titulo-ia">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 py-24 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="inline-flex items-center rounded-full border border-dark-line px-3 py-1 text-sm text-dark-muted">Marcaí IA · em breve</p>
          <h2 id="titulo-ia" className={`mt-5 max-w-xl ${TITULO_SECAO}`}>
            Atendimento no WhatsApp, mesmo com o consultório fechado
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-dark-muted">
            Uma assistente que conversa com o seu paciente e agenda por você. Ela ainda está em construção; a conversa ao lado mostra como vai ser.
          </p>
          <ul className="mt-8 grid max-w-xl gap-2.5 text-[15px] text-[#e7e5e4]">
            {IA_PLANOS.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#a8a29e]" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <ConversaIA />
      </div>
    </section>
  );
}

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-20 py-24" aria-labelledby="titulo-como">
      <div className="mx-auto max-w-7xl px-5">
        <Titulo id="titulo-como">Do link ao Pix em três passos</Titulo>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="flex flex-col gap-2.5">
              <span className="grid size-9 place-items-center rounded-full border border-line-strong text-sm font-semibold">{i + 1}</span>
              <h3 className="mt-1.5 text-lg font-semibold">{p.titulo}</h3>
              <p className="leading-relaxed text-muted">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ChamadaDemo() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24" aria-labelledby="titulo-demo">
      <div className="grid gap-10 rounded-3xl border border-line bg-white px-6 py-14 sm:px-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 id="titulo-demo" className={TITULO_SECAO}>
            Experimente como paciente e como profissional
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Faça uma reserva na página de exemplo, pague o Pix de teste e depois entre no painel para ver a consulta chegar. Na demonstração, nada é
            cobrado.
          </p>
        </div>
        <div className="grid gap-3">
          <Link href={`/${DEMO.slug}`} className="botao min-h-12 px-6 text-base">
            <IconePix /> Agendar como paciente
          </Link>
          <Link href="/entrar" className="botao-secundario min-h-12 px-6 text-base">
            Entrar no painel
          </Link>
          <p className="text-center text-sm text-subtle">
            Painel: <strong className="font-medium text-ink">{DEMO.email}</strong> / <strong className="font-medium text-ink">{DEMO.senha}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted">
        <Logo />
        <p>
          Projeto de portfólio de{" "}
          <a href="https://caiobento.vercel.app" className="font-medium text-ink underline underline-offset-2 hover:text-accent">
            Caio Bento
          </a>{" "}
          ·{" "}
          <a href="https://github.com/caiobento7/agenda" className="font-medium text-ink underline underline-offset-2 hover:text-accent">
            código no GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
