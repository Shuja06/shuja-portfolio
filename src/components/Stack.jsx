import Planet from "./Planet";

const CARDS = [
  {
    label: "Languages",
    color: "#5fe3d8",
    accent: "95,227,216",
    planet: { light: "#57d3c6", mid: "#12615f", seed: 3 },
    items: ["Java", "JavaScript", "Python", "C · SQL"],
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#5fe3d8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 7.5L4.5 12 9 16.5" />
        <path d="M15 7.5L19.5 12 15 16.5" />
      </svg>
    ),
  },
  {
    label: "Web",
    color: "#b49dff",
    accent: "180,157,255",
    planet: { light: "#9b7ce8", mid: "#3a2a72", seed: 11 },
    items: ["React.js", "Node · Express", "Tailwind CSS", "REST APIs"],
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#b49dff" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="8.2" />
        <path d="M3.8 12h16.4" />
        <ellipse cx="12" cy="12" rx="4" ry="8.2" />
      </svg>
    ),
  },
  {
    label: "Data",
    color: "#f0b671",
    accent: "240,182,113",
    planet: { light: "#e0954a", mid: "#75421c", seed: 19 },
    items: ["PostgreSQL", "MongoDB", "MySQL · SQLite", "pgvector"],
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#f0b671" strokeWidth="1.6" strokeLinecap="round">
        <ellipse cx="12" cy="6" rx="7.2" ry="3" />
        <path d="M4.8 6v6c0 1.66 3.22 3 7.2 3s7.2-1.34 7.2-3V6" />
        <path d="M4.8 12v6c0 1.66 3.22 3 7.2 3s7.2-1.34 7.2-3v-6" />
      </svg>
    ),
  },
  {
    label: "Tools",
    color: "#7fb6ff",
    accent: "127,182,255",
    planet: { light: "#5c96e0", mid: "#1c3f78", seed: 27 },
    items: ["Git · GitHub", "Linux", "Docker", "Neovim"],
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#7fb6ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4.5a3.6 3.6 0 0 0 4.8 4.8l-9.6 9.6a2 2 0 0 1-2.8-2.8z" />
        <path d="M4.6 4.6l3.4 3.4" />
        <path d="M8 4.6L4.6 8" />
      </svg>
    ),
  },
];

function StackCard({ card }) {
  return (
    <div className="stack-card" style={{ "--accent": card.accent }}>
      <Planet
        accent={card.color}
        light={card.planet.light}
        mid={card.planet.mid}
        seed={card.planet.seed}
      />

      <div className="relative z-[2] flex items-center gap-[11px]">
        <span
          aria-hidden="true"
          className="grid place-items-center"
          style={{ filter: `drop-shadow(0 0 8px rgba(${card.accent},0.45))` }}
        >
          {card.icon}
        </span>
        <span
          className="font-mono text-[11.5px] font-medium uppercase tracking-[0.22em]"
          style={{ color: card.color }}
        >
          {card.label}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="relative z-[2] mt-4 h-px"
        style={{
          background: `linear-gradient(90deg, rgba(${card.accent},0.6) 0%, rgba(${card.accent},0.24) 30%, rgba(255,255,255,0.045) 62%, transparent 100%)`,
        }}
      />

      <ul className="relative z-[2] mt-6 flex flex-col gap-[15px] text-[15.5px] text-[rgba(238,242,251,0.94)]">
        {card.items.map((item) => (
          <li key={item} className="flex items-center gap-[13px]">
            <span
              className="h-[4.5px] w-[4.5px] flex-shrink-0 rounded-full"
              style={{ background: card.color, boxShadow: `0 0 7px rgba(${card.accent},0.7)` }}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="relative overflow-hidden">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(70% 46% at 20% 6%, rgba(169,139,255,0.07), transparent 72%), radial-gradient(60% 40% at 88% 74%, rgba(111,227,242,0.05), transparent 74%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1180px] px-[clamp(18px,4.5vw,44px)] pb-[clamp(52px,7vw,96px)] pt-[clamp(48px,7vw,96px)]">
        <div className="flex flex-wrap items-start justify-between gap-7">
          <div className="min-w-0">
            <h2
              className="text-[clamp(34px,5.4vw,66px)] font-semibold leading-[1.02] tracking-[-0.055em]"
              style={{ textShadow: "0 0 60px rgba(196,186,255,0.30)" }}
            >
              Toolkit
            </h2>
            <p className="mt-[18px] max-w-[36ch] text-[15.5px] leading-[1.65] text-[rgba(152,163,191,0.95)]">
              Technologies and tools I use for building, designing, and
              solving problems.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3 pt-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
              <span className="text-[rgba(180,157,255,0.95)]">04 — what I work in</span>
            </span>
            <span
              aria-hidden="true"
              className="h-px w-[clamp(120px,16vw,210px)]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(180,157,255,0.65))" }}
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-[clamp(28px,3.5vw,44px)] h-px"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04) 55%, transparent)",
          }}
        />

        <div className="mt-[clamp(28px,3.6vw,46px)] grid grid-cols-1 gap-[clamp(16px,1.8vw,26px)] xs:grid-cols-2 2xl:grid-cols-4">
          {CARDS.map((card) => (
            <StackCard key={card.label} card={card} />
          ))}
        </div>

        <div className="mt-[clamp(26px,3vw,38px)] flex flex-wrap items-center gap-[10px] font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
          <span>Certified</span>
          <span className="text-line-2">·</span>
          <span className="text-muted">Java — Infosys Springboard</span>
          <span className="text-line-2">·</span>
          <span className="text-muted">Git — IIT Bombay</span>
          <span className="text-line-2">·</span>
          <span className="text-muted">Cyber Simulation — Deloitte</span>
        </div>
      </div>
    </section>
  );
}
