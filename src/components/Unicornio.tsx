"use client";

import { useId } from "react";

export type Humor = "feliz" | "radiante" | "triste" | "apaixonado";

const TINTA = "#2a1840";
const CONTORNO = "#dccbf6";
const CHIFRE = "M88 72 Q95 38 100 8 Q105 38 112 72 Z";
const CABECA = "M100 62 C139 62 161 88 161 121 C161 153 135 173 100 173 C65 173 39 153 39 121 C39 88 61 62 100 62 Z";

/** coração centrado em (cx, cy) */
const coracao = (cx: number, cy: number, s: number) =>
  `M${cx} ${cy + 7 * s} C${cx - 13 * s} ${cy - 1 * s} ${cx - 8 * s} ${cy - 12 * s} ${cx} ${cy - 5 * s} C${cx + 8 * s} ${cy - 12 * s} ${cx + 13 * s} ${cy - 1 * s} ${cx} ${cy + 7 * s} Z`;

/** estrelinha de 4 pontas centrada em (cx, cy) */
const estrela = (cx: number, cy: number, s: number) =>
  `M${cx} ${cy - 8 * s} C${cx + 1 * s} ${cy - 2 * s} ${cx + 2 * s} ${cy - 1 * s} ${cx + 8 * s} ${cy} C${cx + 2 * s} ${cy + 1 * s} ${cx + 1 * s} ${cy + 2 * s} ${cx} ${cy + 8 * s} C${cx - 1 * s} ${cy + 2 * s} ${cx - 2 * s} ${cy + 1 * s} ${cx - 8 * s} ${cy} C${cx - 2 * s} ${cy - 1 * s} ${cx - 1 * s} ${cy - 2 * s} ${cx} ${cy - 8 * s} Z`;

function OlhoAberto({ cx }: { cx: number }) {
  return (
    <g className="u-olho">
      <ellipse cx={cx} cy={121} rx={8.6} ry={10.8} fill={TINTA} />
      <circle cx={cx + 3.1} cy={116} r={3.5} fill="#fff" />
      <circle cx={cx - 2.6} cy={125.8} r={1.7} fill="#fff" />
    </g>
  );
}

function Cilios() {
  return (
    <g stroke={TINTA} strokeWidth={2.3} strokeLinecap="round">
      <path d="M70.5 114 l-6.5 -4.5" />
      <path d="M70 119.5 l-7.5 -1" />
      <path d="M129.5 114 l6.5 -4.5" />
      <path d="M130 119.5 l7.5 -1" />
    </g>
  );
}

function Rosto({ humor }: { humor: Humor }) {
  switch (humor) {
    case "radiante":
      return (
        <g>
          <path d="M69 124 Q78 111 87 124" stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <path d="M113 124 Q122 111 131 124" stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <path
            d="M91.5 152 Q100 168 108.5 152 Z"
            fill="#ff6b9e"
            stroke={TINTA}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path d="M95.5 158.5 Q100 155 104.5 158.5 Q100 163 95.5 158.5 Z" fill="#ffa3c4" />
        </g>
      );
    case "triste":
      return (
        <g>
          <path d="M69 107 L85 102" stroke={TINTA} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M131 107 L115 102" stroke={TINTA} strokeWidth={2.4} strokeLinecap="round" />
          <OlhoAberto cx={78} />
          <OlhoAberto cx={122} />
          <path d="M93.5 159 Q100 153 106.5 159" stroke={TINTA} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <path className="u-lagrima" d="M69 133 q-4.5 7.5 0 9.5 q4.5 -2 0 -9.5 Z" fill="#a7dcff" />
        </g>
      );
    case "apaixonado":
      return (
        <g>
          <path className="u-coracao" d={coracao(78, 121, 1.15)} fill="#ff4f8b" />
          <path className="u-coracao" d={coracao(122, 121, 1.15)} fill="#ff4f8b" />
          <path d="M93 153 Q100 161.5 107 153" stroke={TINTA} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      );
    default:
      return (
        <g>
          <Cilios />
          <OlhoAberto cx={78} />
          <OlhoAberto cx={122} />
          <path d="M93.5 154 Q100 160.5 106.5 154" stroke={TINTA} strokeWidth={2.5} fill="none" strokeLinecap="round" />
        </g>
      );
  }
}

type Props = {
  humor?: Humor;
  /** patinhas apoiadas na borda (pra espiar por cima de um cartão) */
  patinhas?: boolean;
  brilhos?: boolean;
  parado?: boolean;
  className?: string;
};

export function Unicornio({ humor = "feliz", patinhas = false, brilhos = true, parado = false, className = "" }: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = (nome: string) => `${nome}-${id}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={`unicornio ${parado ? "parado" : ""} ${className}`}
      role="img"
      aria-label="Unicórnio fofinho"
    >
      <defs>
        <linearGradient id={ref("chifre")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffb46b" />
          <stop offset="0.6" stopColor="#ffd98a" />
          <stop offset="1" stopColor="#fff6c4" />
        </linearGradient>
        <radialGradient id={ref("pele")} cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#fdf7ff" />
          <stop offset="1" stopColor="#eadcff" />
        </radialGradient>
        <clipPath id={ref("recorte-chifre")}>
          <path d={CHIFRE} />
        </clipPath>
      </defs>

      <g className="u-corpo">
        {/* crina de trás */}
        <g>
          <circle className="u-cacho" cx="156" cy="93" r="19" fill="#c7b3ff" />
          <circle className="u-cacho" cx="166" cy="118" r="17" fill="#ffb0d6" />
          <circle className="u-cacho" cx="161" cy="142" r="16" fill="#ffd0a8" />
          <circle className="u-cacho" cx="150" cy="163" r="13.5" fill="#a5efd9" />
          <circle className="u-cacho" cx="45" cy="99" r="13" fill="#ffd0a8" />
          <circle className="u-cacho" cx="40.5" cy="120" r="11" fill="#ffb0d6" />
        </g>

        {/* orelhas */}
        <path d="M56 88 C46 68 48 48 60 36 C72 46 81 62 79 81 Z" fill={`url(#${ref("pele")})`} stroke={CONTORNO} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M61.5 79 C56.5 66 57.5 56 62 48 C68 56 72.5 65 71.5 76 Z" fill="#ffc2dd" />
        <path d="M144 88 C154 68 152 48 140 36 C128 46 119 62 121 81 Z" fill={`url(#${ref("pele")})`} stroke={CONTORNO} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M138.5 79 C143.5 66 142.5 56 138 48 C132 56 127.5 65 128.5 76 Z" fill="#ffc2dd" />

        {/* chifre */}
        <path d={CHIFRE} fill={`url(#${ref("chifre")})`} stroke="#f0a050" strokeWidth={2} strokeLinejoin="round" />
        <g clipPath={`url(#${ref("recorte-chifre")})`} stroke="#ef9c48" strokeWidth={2.6} strokeLinecap="round" opacity={0.75}>
          <path d="M84 60 L116 47" />
          <path d="M87 44 L113 33" />
          <path d="M91 29 L109 21" />
        </g>
        <path d="M95.5 56 Q97.5 36 99.5 20" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.75} />

        {/* cabeça */}
        <path d={CABECA} fill={`url(#${ref("pele")})`} stroke={CONTORNO} strokeWidth={2.5} />

        {/* focinho e bochechas */}
        <ellipse cx="100" cy="149" rx="27" ry="17" fill="#ffe6f2" />
        <ellipse cx="91" cy="145.5" rx="2.5" ry="1.9" fill="#e7a0c2" />
        <ellipse cx="109" cy="145.5" rx="2.5" ry="1.9" fill="#e7a0c2" />
        <ellipse cx="63" cy="139" rx="10.5" ry="6.2" fill="#ff9cc9" opacity={0.62} />
        <ellipse cx="137" cy="139" rx="10.5" ry="6.2" fill="#ff9cc9" opacity={0.62} />

        <Rosto humor={humor} />

        {/* topete */}
        <g>
          <circle className="u-cacho" cx="78" cy="72" r="15.5" fill="#ffb0d6" />
          <circle className="u-cacho" cx="95" cy="65" r="13.5" fill="#c7b3ff" />
          <circle className="u-cacho" cx="112" cy="67" r="13.5" fill="#a5efd9" />
          <circle className="u-cacho" cx="127" cy="77" r="12.5" fill="#ffd0a8" />
          <circle className="u-cacho" cx="66" cy="84" r="9" fill="#c7b3ff" />
        </g>
        <g stroke="#fff" strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.75}>
          <path d="M70 67 q4 -6 11 -6" />
          <path d="M89 59 q3 -4 8 -4.5" />
          <path d="M107 60 q4 -3.5 9 -2.5" />
        </g>

        {patinhas && (
          <g>
            <path d="M64 170 q0 -15 14 -15 q14 0 14 15 v8 q0 7 -7 7 h-14 q-7 0 -7 -7 Z" fill={`url(#${ref("pele")})`} stroke={CONTORNO} strokeWidth={2.5} />
            <path d="M64.6 176 h26.8 v2 q0 7 -7 7 h-12.8 q-7 0 -7 -7 Z" fill="#c9b6ff" />
            <path d="M108 170 q0 -15 14 -15 q14 0 14 15 v8 q0 7 -7 7 h-14 q-7 0 -7 -7 Z" fill={`url(#${ref("pele")})`} stroke={CONTORNO} strokeWidth={2.5} />
            <path d="M108.6 176 h26.8 v2 q0 7 -7 7 h-12.8 q-7 0 -7 -7 Z" fill="#c9b6ff" />
          </g>
        )}
      </g>

      {brilhos && (
        <g fill="#fff4c2">
          <path className="u-brilho" d={estrela(26, 54, 0.9)} />
          <path className="u-brilho" d={estrela(178, 42, 1.1)} fill="#ffd0ec" />
          <path className="u-brilho" d={estrela(186, 158, 0.7)} />
          <path className="u-brilho" d={estrela(16, 150, 0.6)} fill="#d6c8ff" />
        </g>
      )}
    </svg>
  );
}
