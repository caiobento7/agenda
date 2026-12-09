import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

/* As variáveis --fonte e --fonte-titulo alimentam --font-sans e --font-display no tokens.css. */
const fonte = Inter({ subsets: ["latin"], variable: "--fonte" });
const fonteTitulo = Inter_Tight({ subsets: ["latin"], variable: "--fonte-titulo" });

/* Mesmo valor de --bg no tokens.css (o meta theme-color não aceita variável CSS). */
export const viewport: Viewport = { themeColor: "#fbfaf7" };

export const metadata: Metadata = {
  title: { default: "Marcaí | Agendamento online com sinal via Pix", template: "%s | Marcaí" },
  description:
    "Página de agendamento para consultórios de nutrição, psicologia, fisioterapia e fono: o paciente escolhe o horário e garante com um sinal via Pix.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonte.variable} ${fonteTitulo.variable}`}>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
