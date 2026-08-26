import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./tokens.css";
import "./globals.css";
import { PanierProvider } from "@/lib/panier";
import Header from "@/components/Header";
import TiroirPanier from "@/components/TiroirPanier";

export const metadata: Metadata = {
  title: "Pearls",
  description: "Bijoux en perles. Rangs noués main, matières choisies.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" style={{ ["--header-h" as string]: "calc(2 * var(--s2) + 1.7rem)" }}>
      <body>
        <PanierProvider>
          <Header />
          {children}
          <TiroirPanier />
        </PanierProvider>
      </body>
    </html>
  );
}
