import { useId } from "react";

/**
 * Planet horizon closing the stats section. Only the top ~10% of the sphere
 * is visible, so every gradient stop is packed into that band. The rim light
 * uses a vertical gradient: because the limb curves away downward at the
 * sides, that naturally makes the glow brightest at top-centre and fade out
 * toward the edges.
 */
export default function Horizon() {
  const uid = useId().replace(/:/g, "");
  const id = (k) => `${k}${uid}`;

  return (
    <svg className="stats-horizon" viewBox="0 0 1000 1000" aria-hidden="true">
      <defs>
        <linearGradient id={id("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a8ba6" />
          <stop offset="0.7%" stopColor="#38546e" />
          <stop offset="1.8%" stopColor="#1d3149" />
          <stop offset="3.5%" stopColor="#122139" />
          <stop offset="6%" stopColor="#0b1727" />
          <stop offset="9%" stopColor="#070f1c" />
          <stop offset="13%" stopColor="#050b15" />
          <stop offset="100%" stopColor="#02050c" />
        </linearGradient>

        <linearGradient id={id("rim")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eaf9ff" stopOpacity="1" />
          <stop offset="0.7%" stopColor="#a9dcf7" stopOpacity="0.92" />
          <stop offset="2.2%" stopColor="#63aede" stopOpacity="0.5" />
          <stop offset="5%" stopColor="#3c80b0" stopOpacity="0.16" />
          <stop offset="9%" stopColor="#2b5c85" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={id("halo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fdcfa" stopOpacity="0.85" />
          <stop offset="2%" stopColor="#5aa8d8" stopOpacity="0.4" />
          <stop offset="6%" stopColor="#356f9c" stopOpacity="0" />
        </linearGradient>

        {/* opaque grayscale noise so mix-blend can modulate the surface */}
        <filter id={id("terrain")} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="5" seed="17" result="t" />
          <feColorMatrix
            in="t"
            type="matrix"
            values="0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0.33 0.33 0.33 0 0
                    0    0    0    0 1"
          />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.9" intercept="-0.45" />
            <feFuncG type="linear" slope="1.9" intercept="-0.45" />
            <feFuncB type="linear" slope="1.9" intercept="-0.45" />
          </feComponentTransfer>
        </filter>

        <filter id={id("soft")} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="9" />
        </filter>

        <clipPath id={id("clip")}>
          <circle cx="500" cy="500" r="498" />
        </clipPath>
      </defs>

      {/* atmospheric halo above the limb */}
      <circle
        cx="500"
        cy="500"
        r="498"
        fill="none"
        stroke={`url(#${id("halo")})`}
        strokeWidth="14"
        filter={`url(#${id("soft")})`}
      />

      <g clipPath={`url(#${id("clip")})`}>
        <circle cx="500" cy="500" r="498" fill={`url(#${id("body")})`} />
        <rect
          x="0"
          y="0"
          width="1000"
          height="1000"
          filter={`url(#${id("terrain")})`}
          opacity="0.5"
          style={{ mixBlendMode: "overlay" }}
        />
      </g>

      {/* crisp lit limb */}
      <circle cx="500" cy="500" r="498" fill="none" stroke={`url(#${id("rim")})`} strokeWidth="1.8" />
    </svg>
  );
}
