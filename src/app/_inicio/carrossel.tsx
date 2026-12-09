"use client";

import { useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

export type Slide = { id: string; aba: string; selo?: string; conteudo: ReactNode };

const SEM_MOVIMENTO = "(prefers-reduced-motion: reduce)";

function assinarMovimento(avisar: () => void) {
  const consulta = window.matchMedia(SEM_MOVIMENTO);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

/** Quem pediu menos movimento não vê o carrossel trocar sozinho. */
function useSemMovimento() {
  return useSyncExternalStore(
    assinarMovimento,
    () => window.matchMedia(SEM_MOVIMENTO).matches,
    () => false,
  );
}

/**
 * Carrossel do topo no padrão de abas: cada aba mostra uma barra que se enche enquanto o slide está
 * na tela e, quando termina, passa para o próximo. Para com o mouse ou o foco dentro, pelo botão de
 * pausar e com movimento reduzido. Os slides ficam empilhados, então a altura não pula na troca.
 */
export function Carrossel({ slides }: { slides: Slide[] }) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [mouseDentro, setMouseDentro] = useState(false);
  const [focoDentro, setFocoDentro] = useState(false);
  const semMovimento = useSemMovimento();
  const parado = pausado || mouseDentro || focoDentro;

  function irPara(indice: number) {
    setAtual((indice + slides.length) % slides.length);
  }

  function teclas(evento: KeyboardEvent<HTMLDivElement>) {
    const passo = evento.key === "ArrowRight" ? 1 : evento.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    evento.preventDefault();
    const proximo = (atual + passo + slides.length) % slides.length;
    irPara(proximo);
    document.getElementById(`aba-${slides[proximo].id}`)?.focus();
  }

  return (
    <div
      onMouseEnter={() => setMouseDentro(true)}
      onMouseLeave={() => setMouseDentro(false)}
      onFocus={() => setFocoDentro(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocoDentro(false);
      }}
    >
      <div className="grid grid-cols-[minmax(0,1fr)]">
        {slides.map((s, i) => (
          <div
            key={s.id}
            id={`slide-${s.id}`}
            role="tabpanel"
            aria-labelledby={`aba-${s.id}`}
            aria-hidden={i !== atual}
            inert={i !== atual}
            className={`[grid-area:1/1] transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${i === atual ? "visible opacity-100" : "invisible opacity-0"}`}
          >
            {s.conteudo}
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3">
        <div role="tablist" aria-label="Destaques do Marcaí" onKeyDown={teclas} className="grid flex-1 grid-cols-3 gap-2 sm:gap-4">
          {slides.map((s, i) => {
            const ativo = i === atual;
            return (
              <button
                key={s.id}
                id={`aba-${s.id}`}
                type="button"
                role="tab"
                aria-selected={ativo}
                aria-controls={`slide-${s.id}`}
                tabIndex={ativo ? 0 : -1}
                onClick={() => irPara(i)}
                className={`group grid gap-2 rounded-lg pb-1 text-left text-xs font-semibold transition sm:text-sm ${ativo ? "text-ink" : "text-subtle hover:text-ink"}`}
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-line-soft">
                  {ativo && (
                    <span
                      key={`${s.id}-${atual}`}
                      className={`absolute inset-0 origin-left rounded-full bg-accent ${semMovimento ? "" : "animate-progresso"}`}
                      style={{ animationPlayState: parado ? "paused" : "running" }}
                      onAnimationEnd={() => irPara(i + 1)}
                    />
                  )}
                </span>
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {s.aba}
                  {s.selo && <span className="pilula border border-line-input px-2 py-0.5 text-[10px] text-muted">{s.selo}</span>}
                </span>
              </button>
            );
          })}
        </div>
        {!semMovimento && (
          <button
            type="button"
            onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? "Continuar a troca automática" : "Pausar a troca automática"}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line-input bg-white text-ink transition hover:bg-surface-subtle"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
              {pausado ? <path d="M8 5.5v13l10.5-6.5L8 5.5Z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
