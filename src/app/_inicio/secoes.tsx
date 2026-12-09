import Link from "next/link";
import { IconePix } from "@/components/icones";
import { Logo } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";
import { BENEFICIOS, ICONES, NUMEROS, PASSOS, SEGMENTOS } from "./conteudo";
import { ConversaIA, Icone, LinhaPreco, PreviaPainel } from "./ilustracoes";

function Titulo({ id, children, texto, centro = false }: { id: string; children: React.ReactNode; texto?: string; centro?: boolean }) {
  return (
    <div className={centro ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 id={id} className="font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
        {children}
      </h2>
      {texto && <p className="mt-4 text-lg leading-relaxed text-apagado">{texto}</p>}
    </div>
  );
}

function ItemVisto({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-marca-suave text-marca-forte">
        <Icone d={ICONES.visto} className="size-3" />
      </span>
      {children}
    </li>
  );
}

export function Segmentos() {
  return (
    <section id="segmentos" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24" aria-labelledby="titulo-segmentos">
      <Titulo
        id="titulo-segmentos"
        texto="Cada negócio tem a sua tabela de preços, a duração de cada serviço e o sinal que faz sentido. O Marcaí segue o jeito que você já trabalha."
      >
        Para quem atende com hora marcada
      </Titulo>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SEGMENTOS.map((s) => (
          <article key={s.nome} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-linha">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-marca text-tinta">
                <Icone d={ICONES[s.icone]} />
              </span>
              <h3 className="font-titulo text-lg font-bold">{s.nome}</h3>
            </div>
            <p className="mt-4 leading-relaxed text-apagado">{s.texto}</p>
            <div className="mt-5 rounded-2xl bg-fundo p-1.5 ring-1 ring-linha" aria-label={`Exemplo de tabela de preços: ${s.nome}`} role="group">
              {s.servicos.map(([nome, duracao, preco]) => (
                <LinhaPreco key={nome} nome={nome} duracao={duracao} preco={preco} />
              ))}
            </div>
            <ul className="mt-5 grid gap-2 text-sm">
              {s.itens.map((item) => (
                <ItemVisto key={item}>{item}</ItemVisto>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const GESTAO = [
  {
    titulo: "Os números do dia na abertura",
    texto: "Atendimentos de hoje, reservas dos próximos 7 dias, sinais recebidos e o que falta receber no balcão.",
  },
  { titulo: "A semana em uma fileira", texto: "Toque em um dia e a lista mostra só os atendimentos dele, com o próximo cliente em destaque." },
  { titulo: "Bloqueios em um clique", texto: "Folga, feriado ou só parte do dia. Os horários somem da sua página na hora." },
  { titulo: "Serviços e expediente", texto: "Preço, duração e sinal por serviço; dois turnos por dia da semana, folga e antecedência mínima." },
  { titulo: "Link e QR Code prontos", texto: "Copie o link para a bio do Instagram ou imprima o QR Code para deixar no balcão." },
];

export function Gestao() {
  return (
    <section id="gestao" className="scroll-mt-20 bg-fundo py-24" aria-labelledby="titulo-gestao">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.05fr]">
        <PreviaPainel />
        <div>
          <Titulo
            id="titulo-gestao"
            texto="O painel é a sua recepção: abre no celular entre um cliente e outro e mostra o que importa sem você montar planilha."
          >
            Gestão e controle do seu dia
          </Titulo>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {GESTAO.map((g) => (
              <div key={g.titulo} className="border-l-2 border-marca pl-4">
                <dt className="font-titulo font-bold">{g.titulo}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-apagado">{g.texto}</dd>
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
    <section id="recursos" className="scroll-mt-20 bg-marca py-24 text-tinta" aria-labelledby="titulo-recursos">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="titulo-recursos" className="max-w-3xl font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
          Menos mensagem para responder, mais horário vendido
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {BENEFICIOS.map((b) => (
            <article key={b.titulo} className="flex flex-col rounded-3xl bg-white p-6 shadow-xl shadow-tinta/10">
              <h3 className="font-titulo text-lg font-bold">{b.titulo}</h3>
              <p className="mt-3 text-sm leading-relaxed text-apagado">{b.texto}</p>
              <ul className="mt-5 grid gap-2.5 border-t border-linha pt-5 text-sm">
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
    <section className="bg-tinta py-20 text-white" aria-labelledby="titulo-numeros">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id="titulo-numeros" className="max-w-2xl font-titulo text-2xl font-bold tracking-tight sm:text-3xl">
          As regras que seguram a sua agenda
        </h2>
        <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {NUMEROS.map((n) => (
            <div key={n.valor} className="border-t border-white/15 pt-6">
              <dt className="font-titulo text-5xl font-extrabold tracking-tight text-marca">{n.valor}</dt>
              <dd className="mt-3 max-w-[16rem] leading-relaxed text-white/75">{n.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const IA_PLANOS = [
  "Responde no WhatsApp a qualquer hora, com os horários que estão livres de verdade.",
  "Manda o Pix do sinal na conversa e confirma a reserva quando ele cai.",
  "Usa as mesmas regras da sua agenda: nada de horário duplicado ou fora do expediente.",
  "Passa a conversa para você quando o cliente pede algo que ela não resolve.",
];

export function SecaoIA() {
  return (
    <section id="ia" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24" aria-labelledby="titulo-ia">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-tinta px-3 py-1 text-sm font-bold text-marca">Marcaí IA, em breve</p>
          <h2 id="titulo-ia" className="mt-5 max-w-xl font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
            Atendimento no WhatsApp, mesmo com a loja fechada
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-apagado">
            O próximo passo do Marcaí é uma assistente que conversa com o seu cliente e agenda por você. Ela ainda está em construção; a conversa ao
            lado mostra como vai ser.
          </p>
          <ul className="mt-8 grid max-w-xl gap-3">
            {IA_PLANOS.map((p) => (
              <ItemVisto key={p}>{p}</ItemVisto>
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
    <section id="como-funciona" className="scroll-mt-20 bg-fundo py-24" aria-labelledby="titulo-como">
      <div className="mx-auto max-w-7xl px-5">
        <Titulo id="titulo-como" centro>
          Do link ao Pix em três passos
        </Titulo>
        <ol className="mt-12 grid gap-5 sm:grid-cols-3">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="rounded-3xl bg-white p-7 ring-1 ring-linha">
              <span className="grid size-10 place-items-center rounded-full bg-tinta font-titulo font-bold text-marca">{i + 1}</span>
              <h3 className="mt-5 font-titulo text-lg font-bold">{p.titulo}</h3>
              <p className="mt-2 leading-relaxed text-apagado">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ChamadaDemo() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24" aria-labelledby="titulo-demo">
      <div className="grid gap-10 rounded-[2rem] bg-tinta px-6 py-14 text-white sm:px-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 id="titulo-demo" className="font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
            Experimente como cliente e como dono
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/75">
            Faça uma reserva na página de exemplo, pague o Pix de teste e depois entre no painel para ver o atendimento chegar. Na demonstração, nada
            é cobrado.
          </p>
        </div>
        <div className="grid gap-3">
          <Link
            href={`/${DEMO.slug}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-marca px-6 py-3.5 font-semibold text-tinta transition hover:-translate-y-0.5"
          >
            <IconePix /> Agendar como cliente
          </Link>
          <Link
            href="/entrar"
            className="rounded-xl px-6 py-3.5 text-center font-semibold ring-2 ring-white/40 transition hover:bg-white hover:text-tinta"
          >
            Entrar no painel
          </Link>
          <p className="text-center text-sm text-white/60">
            Painel: <strong className="text-white">{DEMO.email}</strong> / <strong className="text-white">{DEMO.senha}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-linha py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-apagado">
        <Logo />
        <p>
          Projeto de portfólio de{" "}
          <a href="https://caiobento.vercel.app" className="font-medium text-marca-forte hover:underline">
            Caio Bento
          </a>{" "}
          ·{" "}
          <a href="https://github.com/caiobento7/agenda" className="font-medium text-marca-forte hover:underline">
            código no GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
