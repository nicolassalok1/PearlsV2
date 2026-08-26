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
    <html lang="fr" style={{ ["--header-h" as string]: "3.4rem" }}>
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
