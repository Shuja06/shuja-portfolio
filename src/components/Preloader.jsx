import { useEffect, useMemo, useState } from "react";
import { prefersReducedMotion } from "../hooks/useReducedMotion";

/* Scripted boot sequence played over the site on first paint.

   0.00 – 0.40s  core ignition
   0.40 – 0.95s  interface formation
   1.00 – 1.45s  identity reveal
   1.50 – 1.78s  system online
   1.78 – 2.00s  transition burst
   2.00s         site starts fading up underneath; overlay rushes past

   Every step is a CSS animation with a fixed delay off a single mount, so the
   whole thing is driven by the compositor and React only decides when the
   overlay hands over. */
const RUN_MS = 2000;
const EXIT_MS = 680;

const NAME = "SHUJA ALI";

/* Seeded so the field is identical on every load — a fresh random layout each
   refresh reads as a glitch rather than a backdrop. */
function makeStarShadow(count) {
  let seed = 0x9e3779b9;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const out = [];
  for (let i = 0; i < count; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const a = (0.18 + rand() * 0.5).toFixed(2);
    const hue = rand() > 0.86 ? "169,139,255" : rand() > 0.7 ? "111,227,242" : "255,255,255";
    out.push(`${x}vw ${y}vh 0 0 rgba(${hue},${a})`);
  }
  return out.join(",");
}

export default function Preloader({ onReveal }) {
  const [phase, setPhase] = useState(() => (prefersReducedMotion() ? "gone" : "run"));
  const stars = useMemo(() => makeStarShadow(70), []);

  useEffect(() => {
    if (phase === "gone") {
      onReveal();
      return;
    }
    const reveal = setTimeout(() => {
      setPhase("exit");
      onReveal();
    }, RUN_MS);
    const clear = setTimeout(() => setPhase("gone"), RUN_MS + EXIT_MS);
    return () => {
      clearTimeout(reveal);
      clearTimeout(clear);
    };
    // Runs once: the timers own every later phase change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Held only while the sequence plays. The overlay covers the page anyway, but
  // a wheel spin during it would otherwise leave the hero already scrolled away
  // by the time it lifts.
  useEffect(() => {
    if (phase !== "run") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div className="pl-root" data-exit={phase === "exit" ? "" : undefined} aria-hidden="true">
      <span className="pl-stars" style={{ boxShadow: stars }} />

      <div className="pl-stage">
        {/* ---- core ignition + interface formation ---- */}
        <div className="pl-hud">
          <span className="pl-core-glow" />
          <span className="pl-dash" />
          <span className="pl-ring pl-ring--1" />
          <span className="pl-ring pl-ring--2" />
          <span className="hero-arc pl-arc" />
          <span className="pl-cross pl-cross--x" />
          <span className="pl-cross pl-cross--y" />
          <span className="pl-orbit pl-orbit--a">
            <i />
          </span>
          <span className="pl-orbit pl-orbit--b">
            <i />
          </span>
          <span className="pl-orbit pl-orbit--c">
            <i />
          </span>
          <span className="pl-core" />
        </div>

        {/* ---- identity reveal ---- */}
        <div className="pl-id">
          <span className="pl-id-ring" />
          <div className="pl-name">
            {/* Split for the per-letter stagger; the plain string stays in the
                label above for anything reading the tree. */}
            {NAME.split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${1000 + i * 42}ms` }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </div>
          <span className="pl-divider" />
          <div className="pl-sub">Information Science · ISE '27</div>
        </div>

        {/* ---- system online ---- */}
        <div className="pl-sys">
          <span className="pl-beam" />
          <div className="pl-sys-row">
            <span className="pl-bracket pl-bracket--l" />
            <span className="pl-sys-text">System Online</span>
            <span className="pl-bracket pl-bracket--r" />
          </div>
          <span className="pl-sys-pip" />
          <div className="pl-dots">
            <i />
            <i />
            <i />
          </div>
        </div>

        {/* ---- transition ---- */}
        <span className="pl-rays" />
        <span className="pl-burst" />
      </div>
    </div>
  );
}
