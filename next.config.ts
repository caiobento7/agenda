import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O PGlite carrega o PostgreSQL em WebAssembly: fica fora do bundle e é lido do node_modules.
  serverExternalPackages: ["@electric-sql/pglite"],
  // A checagem de tipos roda à parte (npm run typecheck, também no CI). Em máquina com pouca
  // memória dá para pular a do build com NEXT_SKIP_TYPECHECK=1.
  typescript: { ignoreBuildErrors: process.env.NEXT_SKIP_TYPECHECK === "1" },
  // A demonstração era o "Studio Exemplo": links antigos (README, e-mails, QR Code) levam ao consultório.
  async redirects() {
    return [{ source: "/studio-exemplo/:caminho*", destination: "/consultorio-exemplo/:caminho*", permanent: false }];
  },
};

export default nextConfig;
