import { useParallax } from "../hooks/useParallax";
import { useMagnetic } from "../hooks/useMagnetic";

const CHIPS = [
  {
    label: "Java",
    color: "#6fe3f2",
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 7L4.5 12 9 17" />
        <path d="M15 7l4.5 5L15 17" />
        <path d="M13.2 5.2l-2.4 13.6" />
      </svg>
    ),
  },
  {
    label: "MERN",
    color: "#a98bff",
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.2l8.6 4.3-8.6 4.3-8.6-4.3L12 3.2z" />
        <path d="M3.4 12l8.6 4.3 8.6-4.3" />
        <path d="M3.4 16.4L12 20.7l8.6-4.3" />
      </svg>
    ),
  },
  {
    label: "AI Systems",
    color: "#6fe3f2",
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
        <path d="M12 2c.5 5.5 4 9 9.5 9.5C16 12 12.5 15.5 12 21c-.5-5.5-4-9-9.5-9.5C8 11 11.5 7.5 12 2z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const textRef = useParallax(18);
  const visualRef = useParallax(-26);
  const workBtn = useMagnetic();
  const touchBtn = useMagnetic();

  return (
    /* overflow-x-clip: the avatar's spinning rings are circles, but their
       boxes are rotated squares whose bounding boxes bulge past the viewport
       and widen the document. Clipping here costs nothing visually. */
    <section aria-label="Intro" className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-[clamp(36px,6vw,72px)] px-[clamp(18px,4.5vw,44px)] pb-[clamp(48px,7vw,92px)] pt-[clamp(36px,7vw,86px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div ref={textRef} className="min-w-0">
          {/* eyebrow */}
          <div style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .04s both" }}>
            <span className="font-mono text-[clamp(10.5px,1.1vw,12px)] uppercase tracking-[0.24em] text-plasma">
              01 — Introducing
            </span>
            <div aria-hidden="true" className="mt-[10px] flex items-center">
              <span
                className="h-px w-[42px]"
                style={{ background: "linear-gradient(90deg, var(--color-plasma), rgba(111,227,242,0.35))" }}
              />
              <span className="mx-[6px] h-[5px] w-[5px] rounded-full bg-plasma shadow-[0_0_10px_var(--color-plasma)]" />
              <span
                className="h-px w-[38px]"
                style={{ background: "linear-gradient(90deg, rgba(111,227,242,0.3), transparent)" }}
              />
            </div>
          </div>

          <h1
            className="mt-[clamp(16px,2vw,24px)] text-[clamp(38px,7vw,78px)] font-bold leading-[1.02] tracking-[-0.05em]"
            style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .12s both" }}
          >
            <span className="text-ink">Shuja </span>
            {/* The visible surname uses a dotless i (U+0131) so the star can
                serve as its tittle; this carries the real spelling for
                screen readers and crawlers. */}
            <span className="sr-only">Ali</span>
            <span aria-hidden="true" className="relative inline-block">
              <span
                style={{
                  backgroundImage: "linear-gradient(180deg,#c8f6fd 0%,#6fe3f2 58%,#37c3d9 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  filter: "drop-shadow(0 0 30px rgba(111,227,242,0.45))",
                }}
              >
                {/* dotless i (U+0131) — the star below serves as its tittle */}
                {"Alı"}
              </span>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  right: "0.1em",
                  top: "-0.08em",
                  transform: "translateX(50%)",
                  filter: "drop-shadow(0 0 10px rgba(111,227,242,0.95))",
                }}
              >
                <svg viewBox="0 0 24 24" className="h-[0.36em] w-[0.3em]" fill="#dffaff">
                  <path d="M12 0c.6 7 4.4 10.8 12 12-7.6 1.2-11.4 5-12 12-.6-7-4.4-10.8-12-12C7.6 10.8 11.4 7 12 0z" />
                </svg>
              </span>
            </span>
          </h1>

          <p
            className="mt-[clamp(18px,2.2vw,26px)] max-w-[46ch] text-[clamp(16px,1.6vw,18.5px)] text-muted"
            style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .22s both" }}
          >
            Always curious, always building something new.
            I enjoy turning ideas into things people can actually use.
          </p>

          {/* capability chips */}
          <div
            className="mt-[clamp(20px,2.4vw,28px)] flex flex-wrap items-center gap-y-3"
            style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .3s both" }}
          >
            {CHIPS.map((chip, i) => (
              <div key={chip.label} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-[10px] h-[3px] w-[3px] rounded-full bg-line-2" />
                )}
                <span className="inline-flex h-[38px] items-center gap-[9px] rounded-[12px] border border-line-2 bg-[rgba(13,18,32,0.6)] px-[14px] font-mono text-[12px] uppercase tracking-[0.11em] text-ink">
                  <span style={{ color: chip.color }}>{chip.icon}</span>
                  {chip.label}
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-[clamp(24px,3vw,34px)] flex flex-wrap gap-3"
            style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .38s both" }}
          >
            <a
              ref={workBtn.elRef}
              href="#work"
              className="inline-flex h-[52px] items-center gap-[10px] rounded-[14px] bg-plasma px-[24px] text-[15.5px] font-semibold text-[#04121a] transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(111,227,242,0.45)]"
            >
              See the work
              <span ref={workBtn.arrowRef} className="font-mono transition-transform duration-[250ms]">
                →
              </span>
            </a>
            <a
              ref={touchBtn.elRef}
              href="mailto:shujaalidhandu06@gmail.com"
              className="inline-flex h-[52px] items-center rounded-[14px] border border-line-2 bg-[rgba(13,18,32,0.5)] px-[24px] text-[15.5px] font-medium text-ink transition-colors duration-[250ms] hover:border-plasma hover:bg-plasma/8"
            >
              Get in touch
            </a>
          </div>

          <div
            className="mt-[clamp(26px,3vw,32px)] flex flex-wrap items-center gap-[18px] font-mono text-[12px] tracking-[0.1em]"
            style={{ animation: "lift .7s cubic-bezier(.2,.7,.2,1) .46s both" }}
          >
            <a
              href="https://github.com/Shuja06"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-[9px] text-dim transition-colors hover:text-plasma"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="#6fe3f2"
                aria-hidden="true"
                style={{ filter: "drop-shadow(0 0 6px rgba(111,227,242,0.5))" }}
              >
                <path d="M12 2.2A9.8 9.8 0 0 0 8.9 21.3c-.5.1-.7-.2-.7-.5v-1.9c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.4.7 1 .7 2v3c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2z" />
              </svg>
              GITHUB ↗
            </a>

            <span aria-hidden="true" className="h-[18px] w-px bg-line-2" />

            <a
              href="https://www.linkedin.com/in/shuja-ali-8271652a4/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-[9px] text-dim transition-colors hover:text-plasma"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
                style={{ filter: "drop-shadow(0 0 6px rgba(20,140,240,0.55))" }}
              >
                <rect width="24" height="24" rx="5" fill="#0d8bf0" />
                <path
                  fill="#fff"
                  d="M7.1 9.4H4.9V19h2.2zM6 5.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM19.1 13.4c0-2.5-1.3-3.7-3.2-3.7-1.4 0-2.2.8-2.5 1.4V9.4h-2.2V19h2.2v-5.1c0-.3 0-.6.1-.8.2-.6.8-1.2 1.7-1.2 1.1 0 1.6.8 1.6 2V19h2.3z"
                />
              </svg>
              LINKEDIN ↗
            </a>
          </div>
        </div>

        <div
          ref={visualRef}
          className="order-[-1] flex min-w-0 justify-center lg:order-2"
          style={{ animation: "lift .8s cubic-bezier(.2,.7,.2,1) .2s both" }}
        >
          <figure
            className="relative grid aspect-square w-full max-w-[430px] place-items-center"
            style={{ animation: "floaty 9s ease-in-out infinite" }}
          >
            {/* ambient nebula glow behind the portrait */}
            <span
              aria-hidden="true"
              className="absolute inset-[4%] rounded-full"
              style={{
                /* fades to fully transparent well inside the box, so there is
                   no clipped edge for the blur to smear into a soft square */
                background:
                  "radial-gradient(circle, rgba(46,132,235,0.5) 0%, rgba(34,100,195,0.26) 38%, rgba(28,80,165,0.08) 54%, transparent 66%)",
                filter: "blur(22px)",
              }}
            />

            {/* dashed orbits, outermost inward */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-dashed"
              style={{
                borderColor: "rgba(120,180,255,0.20)",
                animation: "spinSlow 64s linear infinite",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-[5%] rounded-full border border-dashed"
              style={{
                borderColor: "rgba(120,180,255,0.15)",
                animation: "spinBack 50s linear infinite",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-[14.5%] rounded-full border border-dashed"
              style={{
                borderColor: "rgba(120,180,255,0.13)",
                animation: "spinSlow 40s linear infinite",
              }}
            />

            {/* bright glowing arcs */}
            <span
              aria-hidden="true"
              className="hero-arc inset-[10%]"
              style={{ animation: "spinSlow 28s linear infinite" }}
            />
            <span
              aria-hidden="true"
              className="hero-arc hero-arc--thin inset-[6.5%]"
              style={{ animation: "spinBack 36s linear infinite" }}
            />
            <span
              aria-hidden="true"
              className="hero-arc hero-arc--sweep inset-[16.5%]"
              style={{ animation: "spinSlow 22s linear infinite" }}
            />

            {/* travelling nodes riding the orbits. The starting angle goes on
                a full-size wrapper so the dot orbits the centre; putting it on
                the dot itself only spins the dot in place. */}
            <span
              aria-hidden="true"
              className="absolute inset-[10%] rounded-full"
              style={{ animation: "spinSlow 28s linear infinite" }}
            >
              <span className="absolute inset-0 rounded-full" style={{ transform: "rotate(-34deg)" }}>
                <span className="absolute left-1/2 top-0 -ml-[5.5px] -mt-[5.5px] h-[11px] w-[11px] rounded-full bg-white shadow-[0_0_20px_#7fc4ff,0_0_7px_#ffffff]" />
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
              style={{ animation: "spinBack 44s linear infinite" }}
            >
              <span className="absolute inset-0 rounded-full" style={{ transform: "rotate(-108deg)" }}>
                <span className="absolute left-1/2 top-0 -ml-[3.5px] -mt-[3.5px] h-[7px] w-[7px] rounded-full bg-[#bfe4ff] shadow-[0_0_14px_#6bb8ff]" />
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-[5%] rounded-full"
              style={{ animation: "spinSlow 52s linear infinite" }}
            >
              <span className="absolute inset-0 rounded-full" style={{ transform: "rotate(196deg)" }}>
                <span className="absolute left-1/2 top-0 -ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] rounded-full bg-[#9fd6ff] shadow-[0_0_10px_#6bb8ff]" />
              </span>
            </span>

            {/* portrait */}
            <div
              className="relative h-[66%] w-[66%] overflow-hidden"
              style={{
                /* explicit 50% — Tailwind's rounded-full resolves to
                   calc(infinity * 1px), which the box-shadow geometry
                   renders as a square even though the clip stays circular */
                borderRadius: "50%",
                boxShadow:
                  "0 0 0 1px rgba(130,190,255,0.35), 0 0 70px -12px rgba(56,150,245,0.75), inset 0 0 40px -18px rgba(120,190,255,0.5)",
              }}
            >
              <img
                src="/profile.png"
                alt="Shuja Ali"
                className="h-full w-full select-none object-cover"
                onError={(e) => {
                  if (e.currentTarget.dataset.fallback) return;
                  e.currentTarget.dataset.fallback = "1";
                  e.currentTarget.src =
                    "https://api.dicebear.com/9.x/notionists/svg?seed=Shuja&backgroundColor=121828&radius=50";
                }}
              />
            </div>

            <figcaption className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-[rgba(5,7,15,0.85)] px-3 py-[5px] font-mono text-[10.5px] tracking-[0.12em] uppercase text-muted backdrop-blur-[8px]">
              16-03-2005
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="hidden justify-center pb-[26px] lg:flex">
        <span
          className="flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-dim"
          style={{ animation: "bob 2.6s ease-in-out infinite" }}
        >
          Scroll
          <span className="h-[26px] w-px bg-gradient-to-b from-line-2 to-transparent" />
        </span>
      </div>
    </section>
  );
}
