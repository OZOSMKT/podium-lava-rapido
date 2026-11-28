import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Podium Lava Rápido | Seu carro limpo, seu tempo livre",
  description: "Lavagem automotiva completa em Aparecida de Goiânia, com busca e entrega mediante agendamento.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5XGQ2GNP" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
