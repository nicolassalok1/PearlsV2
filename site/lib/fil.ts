// L'objet-fil photographique (MOTION.md §1bis) : 6 états au repos + 5 transitions de 30 frames,
// rendus dans la bande réservée (E2). Chemins des frames webp (transport fetch-assets, MANIFEST.md §9).

export const NB_ETATS = 6;
export const NB_FRAMES = 30; // frames par transition : 00..29 (00 = état k, 29 = état k+1)
export const LARGEUR_PISTE_SVH = 200; // hauteur de piste par chapitre, en svh (2 viewports)

// Cœur d'un chapitre = 25 % → 75 % de sa piste : le fil est au repos sur l'état du chapitre.
// Transition k→k+1 scrubbée de 75 % du chapitre k à 25 % du chapitre k+1 (MOTION.md §1bis).
export const REPOS_DEBUT = 0.25;
export const REPOS_FIN = 0.75;

export const cheminEtat = (etat: number, petit = false) => `/fil/${petit ? "960/" : ""}F${etat + 1}.webp`;
export const cheminFrame = (transition: number, frame: number, petit = false) =>
  `/fil/${petit ? "960/" : ""}seq-${transition + 1}/${String(frame).padStart(2, "0")}.webp`;

export type PositionFil =
  | { mode: "repos"; chapitre: number; t: 0 }
  | { mode: "transition"; chapitre: number; t: number; frame: number }; // chapitre = k (départ), t ∈ [0,1)

/** Position du fil pour un scroll donné, L = hauteur d'une piste en px. */
export function positionFil(scrollY: number, L: number): PositionFil {
  const p = Math.max(0, scrollY / L); // position continue en chapitres
  const k = Math.min(NB_ETATS - 1, Math.floor(p));
  const f = p - k; // fraction dans la piste k
  if (f >= REPOS_FIN && k < NB_ETATS - 1) {
    const t = (f - REPOS_FIN) / (1 - REPOS_FIN) / 2; // 0 → 0.5 sur la fin de k
    return { mode: "transition", chapitre: k, t, frame: Math.min(NB_FRAMES - 1, Math.floor(t * NB_FRAMES)) };
  }
  if (f < REPOS_DEBUT && k > 0) {
    const t = 0.5 + (f / REPOS_DEBUT) / 2; // 0.5 → 1 sur le début de k
    return { mode: "transition", chapitre: k - 1, t, frame: Math.min(NB_FRAMES - 1, Math.floor(t * NB_FRAMES)) };
  }
  return { mode: "repos", chapitre: k, t: 0 };
}

/** Opacité de chaque cadre pour une position : fondus SÉQUENTIELS au franchissement — le cadre k
 *  s'éteint sur la première moitié de la transition, le cadre k+1 s'allume sur la seconde : deux
 *  chapitres ne partagent jamais un pixel (texte et photo ne se superposent à aucun arrêt, E2). */
export function opacites(pos: PositionFil): number[] {
  const o = new Array(NB_ETATS).fill(0);
  if (pos.mode === "repos") o[pos.chapitre] = 1;
  else {
    o[pos.chapitre] = Math.max(0, 1 - 2 * pos.t);
    o[pos.chapitre + 1] = Math.max(0, 2 * pos.t - 1);
  }
  return o;
}

/** Chapitre dominant (rail, lecture vidéo). */
export const chapitreActif = (pos: PositionFil) =>
  pos.mode === "repos" ? pos.chapitre : pos.t < 0.5 ? pos.chapitre : pos.chapitre + 1;
