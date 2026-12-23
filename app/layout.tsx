import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IBAO | Ambiente Virtual de Aprendizagem",
  description: "Plataforma educacional do IBAO."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
