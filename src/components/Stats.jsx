import { useOnScreen } from "../hooks/useOnScreen";
import CountUp from "./CountUp";
import Horizon from "./Horizon";

const STATS = [
  {
    target: 8.69,
    decimals: 2,
    suffix: "",
    label: "CGPA · B.E. ISE",
    color: "#6fe3f2",
    accent: "111,227,242",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 8.6L12 4.6l9.5 4-9.5 4-9.5-4z" />
        <path d="M6.6 10.6V15c0 1.4 2.4 2.5 5.4 2.5s5.4-1.1 5.4-2.5v-4.4" />
        <path d="M21.5 8.6v4.6" />
        <circle cx="21.5" cy="14.3" r="0.95" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    target: 150,
    decimals: 0,
    suffix: "+",
    label: "LeetCode solved",
    color: "#a98bff",
    accent: "169,139,255",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.4 7.2L4.8 12l4.6 4.8" />
        <path d="M14.6 7.2L19.2 12l-4.6 4.8" />
        <path d="M13.1 5.4l-2.2 13.2" />
      </svg>
    ),
  },
  {
    target: 100,
    decimals: 0,
    suffix: "+",
    label: "Codeforces solved",
    color: "#f5b871",
    accent: "245,184,113",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 4.2h8v4.9a4 4 0 0 1-8 0V4.2z" />
        <path d="M8 5.8H5.6a2.4 2.4 0 0 0 2.5 3.9" />
        <path d="M16 5.8h2.4a2.4 2.4 0 0 1-2.5 3.9" />
        <path d="M12 13.1v2.6" />
        <path d="M10.2 15.7h3.6l.6 3.1H9.6z" />
        <path d="M8.7 19.8h6.6" />
      </svg>
    ),
  },
];

/* Four-pointed sparkle sitting on a column divider */
function Sparkle({ color }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2"
      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
    >
      <svg viewBox="0 0 24 24" width="15" height="15" fill={color}>
        <path d="M12 0c.6 7 4.4 10.8 12 12-7.6 1.2-11.4 5-12 12-.6-7-4.4-10.8-12-12C7.6 10.8 11.4 7 12 0z" />
      </svg>
    </span>
  );
}

function Divider({ color }) {
  return (
    <div
      aria-hidden="true"
      className="relative hidden xs:block w-px self-stretch"
      style={{
        background:
          "linear-gradient(to bottom, transparent, rgba(140,168,214,0.20) 16%, rgba(140,168,214,0.24) 50%, rgba(140,168,214,0.20) 84%, transparent)",
      }}
    >
      <Sparkle color={color} />
    </div>
  );
}

function IconBadge({ stat }) {
  return (
    <div className="relative grid h-[72px] w-[72px] place-items-center sm:h-[84px] sm:w-[84px]">
      {/* outer orbit ring with travelling dot */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: `rgba(${stat.accent},0.34)` }}
      />
      {/* dot rides the outer ring: outer span spins, inner span sets start angle */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{ animation: "spinSlow 18s linear infinite" }}
      >
        <span className="absolute inset-0 rounded-full" style={{ transform: "rotate(52deg)" }}>
          <span
            className="absolute left-1/2 top-0 -ml-[3.5px] -mt-[3.5px] h-[7px] w-[7px] rounded-full"
            style={{
              background: stat.color,
              boxShadow: `0 0 14px ${stat.color}, 0 0 5px ${stat.color}`,
            }}
          />
        </span>
      </span>

      {/* inner ring — an outline with a faint tint, not a filled disc */}
      <span
        aria-hidden="true"
        className="absolute inset-[9px] rounded-full border"
        style={{
          borderColor: `rgba(${stat.accent},0.42)`,
          background: `radial-gradient(circle at 34% 26%, rgba(${stat.accent},0.07), rgba(${stat.accent},0.02) 60%, transparent 82%)`,
        }}
      />

      <span
        className="relative z-10"
        style={{ color: stat.color, filter: `drop-shadow(0 0 8px rgba(${stat.accent},0.55))` }}
      >
        {stat.icon}
      </span>
    </div>
  );
}

function StatCell({ stat, visible }) {
  return (
    <div className="flex min-w-0 flex-col items-center px-2 text-center">
      <IconBadge stat={stat} />

      <div
        className="mt-[clamp(20px,2.6vw,34px)] font-display font-bold leading-[0.95] tracking-[-0.04em] text-[clamp(50px,7.2vw,96px)]"
        style={{
          backgroundImage: `linear-gradient(180deg,#ffffff 0%,#ffffff 28%,${stat.color} 95%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: `drop-shadow(0 0 26px rgba(${stat.accent},0.45))`,
        }}
      >
        <CountUp target={stat.target} decimals={stat.decimals} start={visible} />
        {stat.suffix}
      </div>

      {/* underline with centre notch */}
      <div
        aria-hidden="true"
        className="relative mt-[clamp(16px,2vw,26px)] h-px w-full max-w-[262px]"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${stat.accent},0.3) 20%, rgba(${stat.accent},0.42) 50%, rgba(${stat.accent},0.3) 80%, transparent)`,
        }}
      >
        <span
          className="absolute left-1/2 top-0 h-px w-[74px] -translate-x-1/2"
          style={{ background: stat.color, boxShadow: `0 0 10px ${stat.color}` }}
        />
        <span
          className="absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2"
          style={{
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderTop: `5px solid ${stat.color}`,
            filter: `drop-shadow(0 1px 4px ${stat.color})`,
          }}
        />
      </div>

      <div className="mt-[18px] font-mono text-[clamp(11px,1.15vw,13.5px)] uppercase tracking-[0.17em] text-muted">
        {stat.label}
      </div>
    </div>
  );
}

export default function Stats() {
  const [ref, visible] = useOnScreen();

  return (
    <section aria-label="Numbers" className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1180px] px-[clamp(18px,4.5vw,44px)] pb-[clamp(120px,15vw,210px)] pt-[clamp(52px,7vw,96px)]">
        {/* HUD header */}
        <div className="flex items-center justify-center gap-[clamp(10px,2vw,22px)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 210 24"
            preserveAspectRatio="none"
            className="h-[22px] w-[clamp(48px,17vw,210px)]"
          >
            <defs>
              <linearGradient id="hudL" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6fe3f2" stopOpacity="0" />
                <stop offset="55%" stopColor="#6fe3f2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#6fe3f2" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            <path d="M2 7 H96 L112 17 H208" fill="none" stroke="url(#hudL)" strokeWidth="1.2" />
            <path d="M150 17 H208" fill="none" stroke="#6fe3f2" strokeOpacity="0.5" strokeWidth="1.2" />
          </svg>

          <span
            className="whitespace-nowrap font-mono text-[clamp(10px,1.15vw,13px)] uppercase tracking-[0.3em] text-plasma"
            style={{ textShadow: "0 0 18px rgba(111,227,242,0.55)" }}
          >
            Stats &amp; Achievements
          </span>

          <svg
            aria-hidden="true"
            viewBox="0 0 210 24"
            preserveAspectRatio="none"
            className="h-[22px] w-[clamp(48px,17vw,210px)] -scale-x-100"
          >
            <path d="M2 7 H96 L112 17 H208" fill="none" stroke="url(#hudL)" strokeWidth="1.2" />
            <path d="M150 17 H208" fill="none" stroke="#6fe3f2" strokeOpacity="0.5" strokeWidth="1.2" />
          </svg>
        </div>

        {/* dot under the title */}
        <div aria-hidden="true" className="mt-[14px] flex items-center justify-center">
          <span
            className="h-px w-[74px]"
            style={{ background: "linear-gradient(90deg, transparent, rgba(111,227,242,0.55))" }}
          />
          <span
            className="mx-[7px] h-[6px] w-[6px] rounded-full bg-plasma"
            style={{ boxShadow: "0 0 12px var(--color-plasma)" }}
          />
          <span
            className="h-px w-[74px]"
            style={{ background: "linear-gradient(90deg, rgba(111,227,242,0.55), transparent)" }}
          />
        </div>

        {/* stat columns */}
        <div
          ref={ref}
          className="mt-[clamp(38px,5.5vw,76px)] grid grid-cols-1 items-stretch gap-y-[clamp(44px,6vw,64px)] xs:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)_1px_minmax(0,1fr)]"
        >
          <StatCell stat={STATS[0]} visible={visible} />
          <Divider color={STATS[0].color} />
          <StatCell stat={STATS[1]} visible={visible} />
          <Divider color={STATS[1].color} />
          <StatCell stat={STATS[2]} visible={visible} />
        </div>
      </div>

      {/* sagging orbit line with glowing nodes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 140"
        className="pointer-events-none absolute bottom-[clamp(70px,6.5vw,95px)] left-0 z-0 w-full"
      >
        <defs>
          <linearGradient id="statsArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7ea2c8" stopOpacity="0" />
            <stop offset="22%" stopColor="#9dc4e6" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#a8cdec" stopOpacity="0.44" />
            <stop offset="78%" stopColor="#9dc4e6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#7ea2c8" stopOpacity="0" />
          </linearGradient>
          <filter id="nodeGlow" x="-160%" y="-160%" width="420%" height="420%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <path d="M0 45 Q720 125 1440 45" fill="none" stroke="url(#statsArc)" strokeWidth="1.1" />

        {[
          { x: 240, y: 67.2, c: "#6fe3f2" },
          { x: 720, y: 85, c: "#a98bff" },
          { x: 1200, y: 67.2, c: "#f5b871" },
        ].map((n) => (
          <g key={n.x}>
            <circle cx={n.x} cy={n.y} r="8" fill={n.c} opacity="0.55" filter="url(#nodeGlow)" />
            <circle cx={n.x} cy={n.y} r="5.2" fill={n.c} />
            <circle cx={n.x} cy={n.y} r="2" fill="#ffffff" opacity="0.85" />
          </g>
        ))}
      </svg>

      <Horizon />
    </section>
  );
}
