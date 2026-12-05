import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fonte = Inter({ subsets: ["latin"], variable: "--fonte" });
const fonteTitulo = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--fonte-titulo" });

export const metadata: Metadata = {
  title: { default: "Agenda | Agendamento online com sinal via Pix", template: "%s | Agenda" },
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
