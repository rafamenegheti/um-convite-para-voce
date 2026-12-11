"use client";

import { useEffect, useRef } from "react";

const SIMBOLOS = ["✨", "💖", "✨", "💗", "⭐", "✨", "💜"];

/** Explosão de brilhos em qualquer ponto da tela (também usada pelo toque). */
export function soltarBrilhos(x: number, y: number, quantidade = 12, simbolos?: string[]) {
  window.dispatchEvent(new CustomEvent("brilhos", { detail: { x, y, quantidade, simbolos } }));
}

/** Explosão a partir do centro de um elemento. */
export function brilhosNoElemento(el: Element | null, quantidade = 14, simbolos?: string[]) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  soltarBrilhos(r.left + r.width / 2, r.top + r.height / 2, quantidade, simbolos);
}

export function vibrar(ms = 12) {
  try {
    navigator.vibrate?.(ms);
  } catch {}
}

export function Brilhos() {
  const camada = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = camada.current;
    if (!el) return;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function explodir(x: number, y: number, quantidade: number, simbolos = SIMBOLOS) {
      if (calmo || !el) return;
      const n = Math.min(quantidade, 28);
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        s.className = "faisca";
        s.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        const angulo = (Math.PI * 2 * i) / n + Math.random() * 0.7;
        const distancia = 34 + Math.random() * (quantidade > 10 ? 90 : 46);
        s.style.left = `${x}px`;
        s.style.top = `${y}px`;
        s.style.fontSize = `${10 + Math.random() * 12}px`;
        s.style.setProperty("--dx", `${Math.cos(angulo) * distancia}px`);
        s.style.setProperty("--dy", `${Math.sin(angulo) * distancia - 18}px`);
        s.style.setProperty("--r", `${(Math.random() - 0.5) * 120}deg`);
        s.addEventListener("animationend", () => s.remove(), { once: true });
        el.appendChild(s);
      }
    }

    // toquezinho = brilhinho (só se for toque mesmo, não rolagem)
    let inicio: { x: number; y: number; t: number } | null = null;
    const aoApertar = (e: PointerEvent) => {
      inicio = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const aoSoltar = (e: PointerEvent) => {
      if (!inicio) return;
      const andou = Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y);
      if (andou < 10 && performance.now() - inicio.t < 600) explodir(e.clientX, e.clientY, 6);
      inicio = null;
    };
    const aoPedir = (e: Event) => {
      const d = (e as CustomEvent).detail as { x: number; y: number; quantidade: number; simbolos?: string[] };
      explodir(d.x, d.y, d.quantidade, d.simbolos);
    };

    window.addEventListener("pointerdown", aoApertar, { passive: true });
    window.addEventListener("pointerup", aoSoltar, { passive: true });
    window.addEventListener("brilhos", aoPedir);
    return () => {
      window.removeEventListener("pointerdown", aoApertar);
      window.removeEventListener("pointerup", aoSoltar);
      window.removeEventListener("brilhos", aoPedir);
    };
  }, []);

  return <div ref={camada} aria-hidden className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" />;
}
