"use client";

// Stage 3 — importé de 21st.dev @cnippet.dev/cnippet-collapsible (demo 19706, Base UI).
// Gardé : Root/Trigger/Panel, animation de hauteur (--collapsible-panel-height), data-panel-open.
// Strippé : toutes classes Tailwind, chevron lucide → glyphe hairline, durée → token motion-control.

import { Collapsible as C } from "@base-ui-components/react/collapsible";

export default function Accordeon({
  titre,
  children,
  defaultOpen,
}: {
  titre: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <C.Root className="acc" defaultOpen={defaultOpen}>
      <C.Trigger className="acc-trigger">
        <span>{titre}</span>
        <span className="acc-glyphe" aria-hidden="true">
          +
        </span>
      </C.Trigger>
      <C.Panel className="acc-panel">
        <div className="acc-corps">{children}</div>
      </C.Panel>
    </C.Root>
  );
}
