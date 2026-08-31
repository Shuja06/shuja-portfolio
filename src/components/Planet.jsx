import { useId } from "react";

/**
 * Textured planet sphere, lit from the upper-left.
 * Layers: base gradient -> continent-scale noise -> fine grain -> terminator
 * shadow -> rim light, plus a blurred atmospheric halo behind it all.
 */
export default function Planet({ accent, light, mid, seed }) {
  const uid = useId().replace(/:/g, "");
  const id = (k) => `${k}${uid}`;

  return (
    <svg className="stack-planet" viewBox="0 0 260 260" aria-hidden="true">
      <defs>
        <radialGradient id={id("base")} cx="26%" cy="18%" r="86%">
          <stop offset="0%" stopColor={light} />
          <stop offset="32%" stopColor={mid} />
          <stop offset="66%" stopColor="#05090f" />
          <stop offset="100%" stopColor="#010206" />
        </radialGradient>

        <radialGradient id={id("shade")} cx="24%" cy="16%" r="86%">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="22%" stopColor="#000" stopOpacity="0.12" />
          <stop offset="46%" stopColor="#000" stopOpacity="0.52" />
          <stop offset="70%" stopColor="#000" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.97" />
        </radialGradient>

        <linearGradient id={id("rim")} x1="10%" y1="2%" x2="78%" y2="90%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="12%" stopColor={accent} stopOpacity="1" />
          <stop offset="34%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="62%" stopColor={accent} stopOpacity="0" />
        </linearGradient>

        <filter id={id("rimBlur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>

        {/* Grayscale, fully opaque noise so mix-blend-mode can modulate the sphere */}
        <filter id={id("continents")} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="4" seed={seed} result="t" />
          <feColorMatrix
            in="t"
            type="matrix"
            values="0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0    0    0    0 1"
          />
          <feComponentTransfer>
            <feFuncR type="linear" slope="2.1" intercept="-0.55" />
            <feFuncG type="linear" slope="2.1" intercept="-0.55" />
            <feFuncB type="linear" slope="2.1" intercept="-0.55" />
          </feComponentTransfer>
        </filter>

        <filter id={id("grain")} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.075" numOctaves="3" seed={seed + 5} result="t" />
          <feColorMatrix
            in="t"
            type="matrix"
            values="0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0    0    0    0 1"
          />
        </filter>

        <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>

        <clipPath id={id("clip")}>
          <circle cx="130" cy="130" r="100" />
        </clipPath>
      </defs>

      <circle
        cx="130"
        cy="130"
        r="101"
        fill="none"
        stroke={accent}
        strokeWidth="6"
        opacity="0.26"
        filter={`url(#${id("blur")})`}
      />

      <g clipPath={`url(#${id("clip")})`}>
        <circle cx="130" cy="130" r="100" fill={`url(#${id("base")})`} />
        <rect
          x="30"
          y="30"
          width="200"
          height="200"
          filter={`url(#${id("continents")})`}
          opacity="0.7"
          style={{ mixBlendMode: "overlay" }}
        />
        <rect
          x="30"
          y="30"
          width="200"
          height="200"
          filter={`url(#${id("grain")})`}
          opacity="0.32"
          style={{ mixBlendMode: "overlay" }}
        />
        <circle cx="130" cy="130" r="100" fill={`url(#${id("shade")})`} />
      </g>

      <circle
        cx="130"
        cy="130"
        r="99.5"
        fill="none"
        stroke={`url(#${id("rim")})`}
        strokeWidth="5"
        opacity="0.55"
        filter={`url(#${id("rimBlur")})`}
      />
      <circle cx="130" cy="130" r="99.5" fill="none" stroke={`url(#${id("rim")})`} strokeWidth="1.8" />
    </svg>
  );
}
