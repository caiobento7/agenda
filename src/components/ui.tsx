import Link from "next/link";
import type { StatusReserva } from "@/db/schema";
import { MarcaMarcai, type TomMarca } from "./marca";

/** Logo da plataforma com link. `tom="escuro"` é para fundo grafite. */
export function Logo({ href = "/", tom = "padrao" }: { href?: string; tom?: TomMarca }) {
  return (
    <Link
      href={href}
      aria-label="Marcaí, página inicial"
      className={`inline-flex shrink-0 rounded-md ${tom === "escuro" ? "text-dark-text" : "text-ink"}`}
    >
      <MarcaMarcai tom={tom} className="h-7" />
    </Link>
  );
}

/** Avatar de iniciais (paciente, profissional): primeira letra do primeiro e do último nome. */
export function Iniciais({ nome, className = "size-10 text-sm" }: { nome: string; className?: string }) {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  const letras = partes.length > 1 ? partes[0][0] + partes[partes.length - 1][0] : (partes[0] ?? "?").slice(0, 2);
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-surface-muted font-semibold uppercase text-avatar-fg ${className}`}
    >
      {letras}
    </span>
  );
}

const estilos: Record<StatusReserva, { texto: string; classe: string }> = {
  pendente: { texto: "Aguardando Pix", classe: "bg-warning-bg text-warning-fg" },
  confirmada: { texto: "Confirmada", classe: "bg-success-bg text-success-fg" },
  expirada: { texto: "Expirada", classe: "bg-surface-muted text-muted" },
  cancelada: { texto: "Cancelada", classe: "bg-surface-muted text-muted" },
  conflito: { texto: "Pago após o prazo: devolver sinal", classe: "bg-danger-bg text-danger-fg" },
};

export function SeloStatus({ status }: { status: StatusReserva }) {
  const e = estilos[status];
  return <span className={`pilula ${e.classe}`}>{e.texto}</span>;
}

export function Aviso({ tipo = "erro", children }: { tipo?: "erro" | "ok"; children: React.ReactNode }) {
  const classe = tipo === "erro" ? "border-danger-fg/20 bg-danger-bg text-danger-fg" : "border-success-fg/20 bg-success-bg text-success-fg";
  return (
    <p role={tipo === "erro" ? "alert" : "status"} className={`rounded-lg border px-3 py-2 text-sm ${classe}`}>
      {children}
    </p>
  );
}
