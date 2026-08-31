const ROWS = [
  {
    label: "Degree",
    color: "#6fe3f2",
    accent: "111,227,242",
    title: "B.E. Information Science & Engineering",
    sub: "Canara Engineering College · 2023–2027",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 8.6L12 4.6l9.5 4-9.5 4-9.5-4z" />
        <path d="M6.6 10.6V15c0 1.4 2.4 2.5 5.4 2.5s5.4-1.1 5.4-2.5v-4.4" />
        <path d="M21.5 8.6v4.6" />
      </svg>
    ),
  },
  {
    label: "Focus",
    color: "#a98bff",
    accent: "169,139,255",
    title: "Full-stack systems & AI applications",
    sub: "REST APIs · retrieval · data modelling",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="7.4" />
        <circle cx="12" cy="12" r="3.1" />
        <path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3" />
      </svg>
    ),
  },
  {
    label: "Based",
    color: "#f5b871",
    accent: "245,184,113",
    title: "Mangalore, India",
    sub: "Open to internships · remote or on-site",
    icon: (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21.2c4.2-4.6 6.4-7.9 6.4-10.6a6.4 6.4 0 1 0-12.8 0c0 2.7 2.2 6 6.4 10.6z" />
        <circle cx="12" cy="10.4" r="2.4" />
      </svg>
    ),
  },
];

/* Pointy-top hexagon holding the row icon */
function HexBadge({ row }) {
  return (
    <span className="relative grid h-[52px] w-[46px] flex-shrink-0 place-items-center">
      <svg viewBox="0 0 46 52" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon
          points="23,1.6 44.4,13.8 44.4,38.2 23,50.4 1.6,38.2 1.6,13.8"
          fill={`rgba(${row.accent},0.07)`}
          stroke={`rgba(${row.accent},0.5)`}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="relative"
        style={{ color: row.color, filter: `drop-shadow(0 0 7px rgba(${row.accent},0.5))` }}
      >
        {row.icon}
      </span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* orbital arcs sweeping behind the right column */}
      <span aria-hidden="true" className="about-orbit">
        <span className="about-orbit-ring" />
        <span className="about-orbit-node" />
      </span>
      <span aria-hidden="true" className="about-orbit about-orbit--inner">
        <span className="about-orbit-ring" />
      </span>

      <div className="relative z-10 mx-auto max-w-[1180px] px-[clamp(18px,4.5vw,44px)] pb-[clamp(10px,1.6vw,22px)] pt-[clamp(44px,6vw,80px)]">
        <span className="font-mono text-[clamp(10.5px,1.05vw,12px)] uppercase tracking-[0.22em] text-plasma">
          02 — Who I am
        </span>

        <h2 className="mt-[clamp(12px,1.6vw,20px)] text-[clamp(36px,4.6vw,60px)] font-bold leading-[1.04] tracking-[-0.045em]">
          About me
        </h2>

        <div className="mt-[clamp(28px,3.5vw,48px)] grid grid-cols-1 items-start gap-[clamp(30px,4.5vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="min-w-0">
            <p className="max-w-[32ch] text-[clamp(19px,2.1vw,27px)] leading-[1.36] tracking-[-0.02em] text-ink">
              I'm a student who likes understanding how things work, not just how to use them.
            </p>
            <p className="mt-[22px] max-w-[48ch] text-[16.5px] leading-[1.65] text-muted">
              I spend most of my time building with the MERN stack, exploring cybersecurity on the side, and going back to fundamentals — data structures, operating systems, networks — whenever I want to actually get something instead of just knowing it.
            </p>

            <div className="mt-[clamp(26px,3vw,38px)] flex w-max max-w-full items-center gap-[11px] rounded-full border border-line bg-[rgba(13,18,32,0.5)] px-[18px] py-[12px]">
              <span className="relative grid h-2 w-2 flex-shrink-0 place-items-center">
                <span
                  className="absolute inset-0 rounded-full bg-plasma"
                  style={{ animation: "pulseRing 2.4s ease-out infinite" }}
                />
                <span className="h-[5px] w-[5px] rounded-full bg-plasma" />
              </span>
              <span className="font-mono text-[clamp(10px,1vw,11.5px)] uppercase tracking-[0.13em] text-muted">
                Currently building a knowledge retrieval system
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(22px,2.8vw,34px)]">
            {ROWS.map((row) => (
              <div key={row.label} className="flex items-start gap-[clamp(14px,1.6vw,20px)]">
                <HexBadge row={row} />
                <div className="min-w-0 pt-[3px]">
                  <div
                    className="font-mono text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: row.color }}
                  >
                    {row.label}
                  </div>
                  <div className="mt-[7px] text-[clamp(15.5px,1.5vw,17.5px)] leading-[1.35] tracking-[-0.012em] text-ink">
                    {row.title}
                  </div>
                  <div className="mt-[6px] font-mono text-[clamp(11px,1.1vw,12.5px)] text-dim">
                    {row.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
