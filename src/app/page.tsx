import Link from "next/link";
import { SeloPix } from "@/components/negocio";
import { Logo } from "@/components/ui";
import { DEMO } from "@/lib/demonstracao";

const recursos = [
  {
    titulo: "Sinal via Pix",
    texto: "O cliente garante o horário pagando o sinal. Acabou o furo de quem marca e não aparece.",
    icone: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
  {
    titulo: "Nenhum horário duplicado",
    texto: "Dois clientes no mesmo horário ao mesmo tempo? Só um consegue reservar, sempre.",
    icone: "M3 9.5h18M8 2.5v4M16 2.5v4M5.5 4.5h13A2.5 2.5 0 0 1 21 7v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18V7a2.5 2.5 0 0 1 2.5-2.5ZM9 14.5l2 2 4-4",
  },
  {
    titulo: "Lembrete automático",
    texto: "Confirmação na hora e lembrete por e-mail um dia antes do atendimento.",
    icone: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  },
  {
    titulo: "Seu expediente, do seu jeito",
    texto: "Turnos, intervalo entre atendimentos, antecedência mínima e dias de folga.",
    icone: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
  },
  {
    titulo: "Painel com a agenda do dia",
    texto: "Veja quem vem, quanto já entrou de sinal e bloqueie horários em um clique.",
    icone: "M3 3v18h18M7 15l4-4 3 3 5-6",
  },
  {
    titulo: "Funciona no celular",
    texto: "Seu cliente agenda pelo link do Instagram ou do WhatsApp, sem baixar nada.",
    icone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2",
  },
];

const passos = [
  { titulo: "Crie sua agenda", texto: "Cadastre serviços, preços, valor do sinal e o seu horário de atendimento." },
  { titulo: "Divulgue o link", texto: "Coloque na bio do Instagram e no WhatsApp. O cliente agenda sozinho." },
  { titulo: "Receba o sinal", texto: "O Pix confirma a reserva na hora e o horário aparece no seu painel." },
];

const publicos = ["Barbearias", "Salões e estúdios", "Personal trainers", "Estética", "Tatuadores", "Consultórios"];

function Icone({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Prévia ilustrativa da página de agendamento, com as notificações que o dono recebe. */
function Previa() {
  return (
    <div className="relative mx-auto w-full max-w-sm" aria-hidden>
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-marca/20 ring-1 ring-linha">
        <div className="faixa-marca h-20" />
        <div className="px-5 pb-5">
          <span className="-mt-7 grid size-14 place-items-center rounded-2xl bg-white p-1 shadow-md">
            <span className="faixa-marca grid size-full place-items-center rounded-xl font-titulo text-lg font-extrabold text-sobre-marca">SE</span>
          </span>
          <p className="mt-2 font-titulo text-lg font-bold leading-tight">Studio Exemplo</p>
          <p className="text-xs text-apagado">Agende online em menos de um minuto</p>
          <div className="mt-4 grid gap-2">
            {[
              ["Corte", "45 min", "R$ 60,00", false],
              ["Corte + barba", "75 min", "R$ 90,00", true],
            ].map(([nome, duracao, preco, ativo]) => (
              <div
                key={String(nome)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm ${ativo ? "border-marca bg-marca-suave" : "border-linha"}`}
              >
                <span>
                  <span className="block font-semibold">{nome}</span>
                  <span className="text-xs text-apagado">{duracao}</span>
                </span>
                <span className="font-bold">{preco}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {["09:00", "09:30", "10:30", "11:00"].map((h) => (
              <span
                key={h}
                className={`rounded-full border py-1 text-center text-[11px] font-semibold ${h === "10:30" ? "border-marca bg-marca text-sobre-marca" : "border-linha text-apagado"}`}
              >
                {h}
              </span>
            ))}
          </div>
          <p className="mt-4 rounded-full bg-marca py-2.5 text-center text-sm font-bold text-sobre-marca">Reservar e pagar sinal de R$ 30,00</p>
        </div>
      </div>

      <div className="absolute -right-3 -top-7 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-marca/15 ring-1 ring-linha sm:-right-10">
        <span className="grid size-9 place-items-center rounded-full bg-pix text-white">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
            <path d="M8 1.2 14.8 8 8 14.8 1.2 8Z" />
          </svg>
        </span>
        <div>
          <p className="text-xs text-apagado">Pix recebido</p>
          <p className="text-sm font-bold">+ R$ 30,00</p>
        </div>
      </div>
      <div className="absolute -bottom-7 -left-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-marca/15 ring-1 ring-linha sm:-left-12">
        <span className="grid size-9 place-items-center rounded-full bg-marca-suave text-marca-forte">
          <Icone d="M20 6 9 17l-5-5" className="size-4" />
        </span>
        <div>
          <p className="text-xs text-apagado">Reserva confirmada</p>
          <p className="text-sm font-bold">Sáb, 10:30 · Corte + barba</p>
        </div>
      </div>
    </div>
  );
}

function Navegacao() {
  return (
    <nav className="sticky top-0 z-20 border-b border-linha/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <div className="hidden items-center gap-7 text-sm font-medium text-apagado md:flex">
          <a href="#recursos" className="transition hover:text-tinta">
            Recursos
          </a>
          <a href="#como-funciona" className="transition hover:text-tinta">
            Como funciona
          </a>
          <Link href={`/${DEMO.slug}`} className="transition hover:text-tinta">
            Exemplo
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="rounded-xl px-3 py-2 text-sm font-semibold text-tinta transition hover:bg-fundo">
            Entrar
          </Link>
          <Link href="/cadastro" className="botao">
            Criar agenda
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function Inicio() {
  return (
    <div className="min-h-dvh bg-white">
      <Navegacao />

      <header className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_80%_20%,rgb(255_91_20/0.14),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pb-24 pt-14 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
          <div>
            <SeloPix texto="Sinal via Pix confirmado na hora" />
            <h1 className="mt-5 font-titulo text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Agenda cheia e cliente que{" "}
              <span className="bg-gradient-to-r text-marca-forte">aparece.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-apagado">
              Sua página de agendamento online: o cliente escolhe o serviço e o horário, paga o sinal via Pix e recebe a confirmação. Você só
              abre o painel para ver o dia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cadastro" className="botao !px-6 !py-3.5 text-base shadow-lg shadow-marca/25">
                Criar minha agenda
              </Link>
              <Link href={`/${DEMO.slug}`} className="botao-secundario !px-6 !py-3.5 text-base">
                Ver página de exemplo
              </Link>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-apagado sm:grid-cols-2">
              {["Pronta para Instagram e WhatsApp", "Pix confirmado automaticamente", "Lembrete por e-mail", "Na demonstração, nada é cobrado"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-marca-suave text-marca-forte">
                    <Icone d="M20 6 9 17l-5-5" className="size-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Previa />
        </div>
      </header>

      <section className="border-y border-linha bg-fundo py-6" aria-label="Para quem é">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-sm font-semibold text-apagado">
          <span className="text-xs uppercase tracking-wider">Feito para</span>
          {publicos.map((p) => (
            <span key={p} className="font-titulo text-base text-tinta/70">
              {p}
            </span>
          ))}
        </div>
      </section>

      <main>
        <section id="recursos" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24" aria-labelledby="titulo-recursos">
          <p className="text-sm font-semibold uppercase tracking-wider text-marca-forte">Recursos</p>
          <h2 id="titulo-recursos" className="mt-2 max-w-2xl font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tudo para parar de perder horário
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recursos.map((r) => (
              <div key={r.titulo} className="rounded-3xl border border-linha bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-marca/10">
                <span className="grid size-12 place-items-center rounded-2xl bg-marca-suave text-marca-forte">
                  <Icone d={r.icone} />
                </span>
                <h3 className="mt-5 font-titulo text-lg font-bold">{r.titulo}</h3>
                <p className="mt-2 leading-relaxed text-apagado">{r.texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-20 bg-fundo py-24" aria-labelledby="titulo-como">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-center text-sm font-semibold uppercase tracking-wider text-marca-forte">Como funciona</p>
            <h2 id="titulo-como" className="mt-2 text-center font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">
              Do link ao Pix em três passos
            </h2>
            <ol className="mt-12 grid gap-5 sm:grid-cols-3">
              {passos.map((p, i) => (
                <li key={p.titulo} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-linha">
                  <span className="font-titulo text-5xl font-extrabold text-marca/20">0{i + 1}</span>
                  <h3 className="mt-3 font-titulo text-lg font-bold">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-apagado">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="faixa-marca relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-sobre-marca sm:px-12">
            <span aria-hidden className="absolute -left-16 -top-16 size-64 rounded-full border-[32px] border-white/10" />
            <div className="relative">
              <h2 className="font-titulo text-3xl font-extrabold tracking-tight sm:text-4xl">Experimente como cliente e como dono</h2>
              <p className="mx-auto mt-4 max-w-xl text-sobre-marca/85">
                Faça uma reserva na página de exemplo e depois entre no painel com <strong>{DEMO.email}</strong> / <strong>{DEMO.senha}</strong>.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href={`/${DEMO.slug}`} className="rounded-xl bg-white px-6 py-3.5 font-semibold text-marca-forte shadow-lg shadow-black/10 transition hover:-translate-y-0.5">
                  Agendar como cliente
                </Link>
                <Link href="/entrar" className="rounded-xl px-6 py-3.5 font-semibold ring-2 ring-sobre-marca/70 transition hover:bg-white/15">
                  Entrar no painel
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-linha py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-apagado">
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
    </div>
  );
}
