const TECH = [
  "Java",
  "JavaScript",
  "Python",
  "React",
  "Node",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "FastAPI",
  "Docker",
  "Linux",
];

function Group() {
  return (
    <span className="flex gap-11">
      {TECH.map((t) => (
        <span key={t} className="flex gap-11">
          <span>{t}</span>
          <span className="text-plasma">/</span>
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line bg-[rgba(9,13,25,0.7)] py-[15px]"
    >
      <div
        className="flex w-max gap-11 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.16em] text-dim"
        style={{ animation: "marquee 34s linear infinite" }}
      >
        <Group />
        <Group />
      </div>
    </div>
  );
}
