"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Piece } from "./pieces";

type Ligne = { piece: Piece; longueur: string; qte: number };

type PanierCtx = {
  lignes: Ligne[];
  ouvert: boolean;
  ouvrir: () => void;
  fermer: () => void;
  ajouter: (piece: Piece, longueur: string) => void;
  retirer: (slug: string, longueur: string) => void;
  changerQte: (slug: string, longueur: string, delta: number) => void;
  total: number;
  nombre: number;
};

const Ctx = createContext<PanierCtx | null>(null);

export function PanierProvider({ children }: { children: React.ReactNode }) {
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [ouvert, setOuvert] = useState(false);

  const ajouter = useCallback((piece: Piece, longueur: string) => {
    setLignes((ls) => {
      const i = ls.findIndex((l) => l.piece.slug === piece.slug && l.longueur === longueur);
      if (i >= 0) {
        const copie = [...ls];
        copie[i] = { ...copie[i], qte: copie[i].qte + 1 };
        return copie;
      }
      return [...ls, { piece, longueur, qte: 1 }];
    });
    setOuvert(true);
  }, []);

  const retirer = useCallback((slug: string, longueur: string) => {
    setLignes((ls) => ls.filter((l) => !(l.piece.slug === slug && l.longueur === longueur)));
  }, []);

  const changerQte = useCallback((slug: string, longueur: string, delta: number) => {
    setLignes((ls) =>
      ls
        .map((l) =>
          l.piece.slug === slug && l.longueur === longueur ? { ...l, qte: Math.max(0, l.qte + delta) } : l,
        )
        .filter((l) => l.qte > 0),
    );
  }, []);

  const value = useMemo<PanierCtx>(() => {
    const total = lignes.reduce((s, l) => s + l.piece.prix * l.qte, 0);
    const nombre = lignes.reduce((s, l) => s + l.qte, 0);
    return {
      lignes,
      ouvert,
      ouvrir: () => setOuvert(true),
      fermer: () => setOuvert(false),
      ajouter,
      retirer,
      changerQte,
      total,
      nombre,
    };
  }, [lignes, ouvert, ajouter, retirer, changerQte]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePanier() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePanier hors PanierProvider");
  return ctx;
}
