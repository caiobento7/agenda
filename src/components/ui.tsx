import Link from "next/link";
import type { StatusReserva } from "@/db/schema";

/** Símbolo do Marcaí: o balão do "marca aí pra mim" com o check de horário confirmado. */
export function SimboloMarcai({ className = "size-8", balao = "var(--color-marca)", check = "#fff" }: { className?: string; balao?: string; check?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <path fill={balao} d="M16 6h32a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H30L16 60V50A12 12 0 0 1 4 38V18A12 12 0 0 1 16 6z" />
      <path d="M20 28l8 8 16-16" fill="none" stroke={check} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Marca da plataforma. `claro` é para usar sobre o laranja: balão carvão com o check laranja. */
export function Logo({ href = "/", claro = false }: { href?: string; claro?: boolean }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 font-titulo text-xl font-bold tracking-tight ${claro ? "text-sobre-marca" : "text-tinta"}`}>
      {claro ? <SimboloMarcai balao="var(--color-sobre-marca)" check="var(--color-marca)" /> : <SimboloMarcai />}
      marcaí
    </Link>
  );
}

const estilos: Record<StatusReserva, { texto: string; classe: string }> = {
  pendente: { texto: "Aguardando Pix", classe: "bg-amber-100 text-amber-800" },
  confirmada: { texto: "Confirmada", classe: "bg-emerald-100 text-emerald-800" },
  expirada: { texto: "Expirada", classe: "bg-slate-100 text-slate-600" },
  cancelada: { texto: "Cancelada", classe: "bg-slate-100 text-slate-600" },
  conflito: { texto: "Pago após o prazo: devolver sinal", classe: "bg-rose-100 text-rose-800" },
};

export function SeloStatus({ status }: { status: StatusReserva }) {
  const e = estilos[status];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${e.classe}`}>{e.texto}</span>;
}

export function Aviso({ tipo = "erro", children }: { tipo?: "erro" | "ok"; children: React.ReactNode }) {
  const classe = tipo === "erro" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-800";
  return (
    <p role={tipo === "erro" ? "alert" : "status"} className={`rounded-lg border px-3 py-2 text-sm ${classe}`}>
      {children}
    </p>
  );
}
