"use client";

import { useEffect, useRef } from "react";

/** Apparition au défilement : opacité + 8 px, 480 ms, une seule fois. Rien sous reduced-motion. */
export function Reveal({ children, as: Tag = "div", className = "", ...rest }: { children: React.ReactNode; as?: "div" | "section" | "ul" | "li" | "article"; className?: string } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const T = Tag as any;
  return <T ref={ref} className={`reveal ${className}`.trim()} {...rest}>{children}</T>;
}
