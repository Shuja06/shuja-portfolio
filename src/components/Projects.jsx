import { useTilt } from "../hooks/useTilt";

const PROJECTS = [
  {
    index: "/01",
    title: "Personal Knowledge Digital Twin",
    badge: { text: "Building now", tone: "nova" },
    repo: "https://github.com/Shuja06/DigitalTwin",
    paragraphs: [
      "A multi-agent AI system that captures the knowledge buried in emails, documents and meeting transcripts, then makes it answerable in conversation — semantic chunking and embeddings over pgvector, wired to a knowledge graph.",
    ],
    skills: [
      { name: "Python", pct: 79.4, dot: "#4584b6", dotGlow: "rgba(69,132,182,0.7)", from: "#2b5b8c", to: "#5a9fd4", barGlow: "rgba(69,132,182,0.5)" },
      { name: "JavaScript", pct: 15, dot: "#f0db4f", dotGlow: "rgba(240,219,79,0.7)", from: "#c9b428", to: "#f0db4f", barGlow: "rgba(240,219,79,0.45)" },
      { name: "CSS", pct: 5.2, dot: "#9d6fe8", dotGlow: "rgba(157,111,232,0.7)", from: "#5f3fa8", to: "#a97ff0", barGlow: "rgba(157,111,232,0.5)" },
      { name: "Neo4j", pct: 4, dot: "#34d2e1", dotGlow: "rgba(69, 121, 225, 0.6)", from: "#6d8de3", to: "#1446a9", barGlow: "rgba(217,221,229,0.35)" },
      { name: "Other", pct: 0.4, dot: "#d9dde5", dotGlow: "rgba(217,221,229,0.6)", from: "#6a7592", to: "#d9dde5", barGlow: "rgba(217,221,229,0.35)" },
    ],
  },
  {
    index: "/02",
    title: "Vehicle Rental Platform",
    badge: { text: "2025", tone: "year" },
    repo: "https://github.com/Shuja06/VehicleRental",
    reversed: true,
    paragraphs: [
      "Peer-to-peer rentals end to end: search and listings on the front, REST APIs handling authentication, booking workflows and vehicle management behind them.",
      "Owners list with pricing and availability, renters filter by city and date, and the booking flow rejects conflicting reservations before confirming.",
    ],
    skills: [
      { name: "JavaScript", pct: 14, dot: "#f0db4f", dotGlow: "rgba(240,219,79,0.7)", from: "#c9b428", to: "#f0db4f", barGlow: "rgba(240,219,79,0.45)" },
      { name: "React", pct: 60, dot: "#61dafb", dotGlow: "rgba(97,218,251,0.7)", from: "#2b8fae", to: "#61dafb", barGlow: "rgba(97,218,251,0.5)" },
      { name: "Node · Express", pct: 18, dot: "#8cc84b", dotGlow: "rgba(140,200,75,0.7)", from: "#5a8a2e", to: "#8cc84b", barGlow: "rgba(140,200,75,0.5)" },
      { name: "MongoDB", pct: 10, dot: "#4faa41", dotGlow: "rgba(79,170,65,0.7)", from: "#2f7a2a", to: "#4faa41", barGlow: "rgba(79,170,65,0.5)" },
      { name: "Tailwind CSS", pct: 46, dot: "#38bdf8", dotGlow: "rgba(56,189,248,0.7)", from: "#1d7fa8", to: "#38bdf8", barGlow: "rgba(56,189,248,0.5)" },
    ],
  },
  {
    index: "/03",
    title: "School ERP System",
    badge: { text: "2025", tone: "year" },
    repo: "https://github.com/Shuja06/School-ERP",
    paragraphs: [
      "One system, four audiences. Role-based access gives admins, teachers, students and parents their own view of records, attendance and fees.",
      "Attendance and fee entries write to shared, indexed collections, so every role reads the same source of truth without seeing more than its permissions allow.",
    ],
    skills: [
      { name: "JavaScript", pct: 40, dot: "#f0db4f", dotGlow: "rgba(240,219,79,0.7)", from: "#c9b428", to: "#f0db4f", barGlow: "rgba(240,219,79,0.45)" },
      { name: "React", pct: 24, dot: "#61dafb", dotGlow: "rgba(97,218,251,0.7)", from: "#2b8fae", to: "#61dafb", barGlow: "rgba(97,218,251,0.5)" },
      { name: "Node · Express", pct: 20, dot: "#8cc84b", dotGlow: "rgba(140,200,75,0.7)", from: "#5a8a2e", to: "#8cc84b", barGlow: "rgba(140,200,75,0.5)" },
      { name: "MongoDB", pct: 11, dot: "#4faa41", dotGlow: "rgba(79,170,65,0.7)", from: "#2f7a2a", to: "#4faa41", barGlow: "rgba(79,170,65,0.5)" },
      { name: "JWT · RBAC", pct: 5, dot: "#a98bff", dotGlow: "rgba(169,139,255,0.7)", from: "#7c5cd6", to: "#b79cff", barGlow: "rgba(169,139,255,0.55)" },
    ],
  },
];

function ProjectCard({ project }) {
  const { cardRef, glowRef, arrowRef } = useTilt();

  return (
    <article
      ref={cardRef}
      className="relative border-b border-line py-[clamp(26px,3.4vw,40px)] transition-transform duration-[350ms] ease-[cubic-bezier(.2,.7,.2,1)]"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[400ms]"
        style={{
          background:
            "radial-gradient(340px 200px at var(--mx,50%) var(--my,50%), rgba(111,227,242,0.10), transparent 70%)",
        }}
      />
      <div
        className={
          "relative grid grid-cols-1 items-start gap-[clamp(20px,3vw,44px)] md:grid-cols-[48px_minmax(0,1fr)] " +
          (project.reversed
            ? "3xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)_64px]"
            : "3xl:grid-cols-[64px_minmax(0,1fr)_minmax(0,0.72fr)]")
        }
      >
        <div
          className={
            "hidden pt-[6px] font-mono text-[12px] tracking-[0.1em] text-dim md:block" +
            (project.reversed ? " 3xl:order-3 3xl:text-right" : "")
          }
        >
          {project.index}
        </div>

        <div className={"min-w-0" + (project.reversed ? " 3xl:order-2" : "")}>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-[clamp(22px,2.7vw,30px)] font-semibold tracking-[-0.03em]">
              {project.title}
            </h3>
            {project.badge.tone === "nova" ? (
              <span className="rounded-full border border-nova/40 bg-nova/10 px-[10px] py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-nova">
                {project.badge.text}
              </span>
            ) : (
              <span className="font-mono text-[11px] tracking-[0.1em] text-dim">
                {project.badge.text}
              </span>
            )}
          </div>

          {project.paragraphs.map((p, i) => (
            <p
              key={i}
              className={(i === 0 ? "mt-[14px]" : "mt-3") + " max-w-[52ch] text-[16.5px] text-muted"}
            >
              {p}
            </p>
          ))}

          <a
            href={project.repo}
            target="_blank"
            rel="noopener"
            className="mt-[22px] inline-flex h-[38px] items-center gap-[9px] rounded-full border border-line-2 px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-plasma hover:bg-plasma/8 hover:text-ink"
          >
            GitHub <span ref={arrowRef} className="font-mono transition-transform duration-[250ms]">↗</span>
          </a>
        </div>

        <div
          className={
            "hidden min-w-0 rounded-[14px] border border-line bg-[rgba(13,18,32,0.66)] p-[14px] font-mono text-[11px] text-dim 3xl:block" +
            (project.reversed ? " 3xl:order-1" : "")
          }
        >
          <div className="flex justify-between uppercase tracking-[0.1em] text-dim">
            <span>tech stack</span>
            <span className="text-plasma">{project.skills.length}</span>
          </div>
          <div className="mt-[14px] flex flex-col gap-[13px]">
            {project.skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-muted">
                  <span className="flex items-center gap-[7px]">
                    <span
                      className="h-[6px] w-[6px] rounded-full"
                      style={{ background: s.dot, boxShadow: `0 0 8px ${s.dotGlow}` }}
                    />
                    {s.name}
                  </span>
                  <span className="text-dim">{s.pct}%</span>
                </div>
                <div className="mt-[6px] h-[5px] overflow-hidden rounded-[3px] bg-line">
                  <span
                    className="block h-full rounded-[3px]"
                    style={{
                      width: s.pct + "%",
                      background: `linear-gradient(90deg,${s.from},${s.to})`,
                      boxShadow: `0 0 12px ${s.barGlow}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1180px] px-[clamp(18px,4.5vw,44px)] pb-[clamp(44px,6vw,80px)] pt-[clamp(6px,1vw,16px)]">
        <div className="flex flex-wrap items-baseline justify-between gap-5 border-b border-line pb-6">
          <h2 className="text-[clamp(26px,3.6vw,40px)] font-semibold tracking-[-0.035em]">
            Projects
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim text-green-500">
            03 — My Work
          </span>
        </div>

        <div className="flex flex-col">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        <div className="mt-7">
          <a
            href="https://github.com/Shuja06"
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-[10px] font-mono text-[12px] uppercase tracking-[0.12em]"
          >
            Everything else on GitHub{" "}
            <span className="font-mono transition-[margin] duration-200 group-hover:ml-[6px]">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
