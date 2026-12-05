import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const fonte = Manrope({ subsets: ["latin"], variable: "--fonte" });
const fonteTitulo = Unbounded({ subsets: ["latin"], variable: "--fonte-titulo" });

export const viewport: Viewport = { themeColor: "#ff5b14" };

export const metadata: Metadata = {
  title: { default: "Marcaí | Agendamento online com sinal via Pix", template: "%s | Marcaí" },
  description:
    "Página de agendamento para barbearias, estúdios e personal trainers: o cliente escolhe o horário e garante com um sinal via Pix.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonte.variable} ${fonteTitulo.variable}`}>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
