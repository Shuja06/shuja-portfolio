import { useEffect } from "react";

/* notched (octagonal) corners for the résumé button */
const OCT =
  "polygon(15px 0, calc(100% - 15px) 0, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0 calc(100% - 15px), 0 15px)";

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export default function MobileMenu({ items, activeId, onClose }) {
  // stop the page behind the overlay from scrolling
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-[rgba(3,5,11,0.9)] backdrop-blur-xl" onClick={onClose} />

      <div className="relative m-3 flex h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-[24px] border border-line bg-[#05070f]">
        {/* ── planet + orbits ─────────────────────────────── */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span
            className="absolute"
            style={{ right: "-40%", top: "40%", width: "84%", aspectRatio: "1" }}
          >
            {/* body */}
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 13% 44%, #16334c 0%, #0e2033 24%, #081222 48%, #050a13 72%, #03070d 100%)",
              }}
            />
            {/* surface mottling */}
            <span
              className="absolute inset-0 rounded-full opacity-[0.5]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 26% 34%, rgba(255,255,255,0.08), transparent 22%),radial-gradient(circle at 40% 62%, rgba(0,0,0,0.4), transparent 26%),radial-gradient(circle at 20% 70%, rgba(255,255,255,0.05), transparent 20%),radial-gradient(circle at 34% 22%, rgba(0,0,0,0.35), transparent 18%)",
              }}
            />
            {/* lit limb along the left edge */}
            <span
              className="absolute inset-0 rounded-full"
              style={{
                padding: "2px",
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 150deg, rgba(120,215,255,0.25) 186deg, rgba(150,235,255,0.95) 232deg, rgba(120,215,255,0.5) 280deg, transparent 320deg)",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
                filter: "drop-shadow(0 0 12px rgba(90,190,255,0.8))",
              }}
            />
          </span>

          {/* orbit arcs — kept to the right half so they clear the nav labels.
              Node offsets solve x on the circle for the chosen y:
              left% = 50 - 50*sqrt(1 - (2*(top%/100) - 1)^2) */}
          <span
            className="absolute rounded-full border"
            style={{
              right: "-30%",
              top: "26%",
              width: "86%",
              aspectRatio: "1",
              borderColor: "rgba(110,190,255,0.3)",
              transform: "rotate(-12deg)",
            }}
          >
            <span className="absolute left-[4.2%] top-[30%] h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6fe3f2] shadow-[0_0_12px_#6fe3f2]" />
          </span>
          <span
            className="absolute rounded-full border"
            style={{
              right: "-34%",
              top: "34%",
              width: "94%",
              aspectRatio: "1",
              borderColor: "rgba(150,120,235,0.32)",
              transform: "rotate(8deg)",
            }}
          >
            <span className="absolute left-[7.4%] top-[65%] h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a98bff] shadow-[0_0_12px_#a98bff]" />
            <span className="absolute left-[25%] top-[86.6%] h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a98bff] shadow-[0_0_10px_#a98bff]" />
          </span>
        </span>

        {/* ── header ──────────────────────────────────────── */}
        <div className="relative flex items-start justify-between gap-3 px-6 pt-6">
          <div className="flex min-w-0 items-center gap-[clamp(10px,3.5vw,16px)]">
            <span
              aria-hidden="true"
              className="relative grid h-[clamp(42px,13vw,54px)] w-[clamp(42px,13vw,54px)] flex-shrink-0 place-items-center"
            >
              <span
                className="absolute inset-0 rounded-full border border-dashed"
                style={{ borderColor: "rgba(111,227,242,0.35)", animation: "spinSlow 20s linear infinite" }}
              >
                <span className="absolute left-1/2 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-plasma shadow-[0_0_9px_var(--color-plasma)]" />
              </span>
              <span className="absolute inset-[8px] rounded-full border border-plasma/45" />
              <span className="h-[13px] w-[13px] rounded-full bg-plasma shadow-[0_0_16px_var(--color-plasma)]" />
            </span>
            <span className="min-w-0">
              <span className="block whitespace-nowrap font-mono text-[clamp(15px,4.6vw,19px)] font-medium uppercase tracking-[0.14em] text-ink">
                Shuja Ali
              </span>
              <span className="mt-[6px] block whitespace-nowrap font-mono text-[clamp(9.5px,3vw,12px)] uppercase tracking-[0.14em] text-plasma">
                System / ISE &apos;27
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-[clamp(42px,13vw,52px)] w-[clamp(42px,13vw,52px)] flex-shrink-0 place-items-center rounded-full border border-line-2 text-ink transition-colors hover:border-plasma hover:text-plasma"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* divider with node */}
        <div aria-hidden="true" className="relative mx-6 mt-6 h-px bg-line">
          <span className="absolute left-[38%] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-plasma shadow-[0_0_10px_var(--color-plasma)]" />
        </div>

        {/* ── nav ─────────────────────────────────────────── */}
        <nav className="relative min-h-0 flex-1 overflow-y-auto px-6">
          {/* min-h-full (not h-full): spreads the rows when there is room, but
              grows and scrolls instead of clipping when there isn't */}
          <ul className="flex min-h-full flex-col justify-around py-2">
            {items.map((item, i) => {
              const active = activeId === item.id;
              return (
                <li key={item.id} className={i > 0 ? "border-t border-line" : ""}>
                  <a
                    href={"#" + item.id}
                    onClick={onClose}
                    className="group flex items-center gap-[clamp(10px,3.5vw,16px)] py-[clamp(15px,2.7vh,26px)]"
                  >
                    <span className="grid w-[12px] flex-shrink-0 place-items-center">
                      {active && (
                        <span className="h-[9px] w-[9px] rounded-full bg-plasma shadow-[0_0_12px_var(--color-plasma)]" />
                      )}
                    </span>
                    <span
                      className="font-mono text-[clamp(16px,5vw,20px)] tracking-[0.06em]"
                      style={{ color: active ? "var(--color-plasma)" : "#5b6b96" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 whitespace-nowrap font-mono text-[clamp(17px,5.2vw,21px)] uppercase tracking-[0.14em] text-ink transition-colors group-hover:text-plasma">
                      {item.label}
                    </span>
                    <span className="text-plasma/85 transition-transform group-hover:translate-x-1">
                      <Chevron />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── résumé ──────────────────────────────────────── */}
        <div className="relative px-6 pt-2">
          <a
            href="/uploads/Resume.pdf"
            target="_blank"
            rel="noopener"
            onClick={onClose}
            className="block p-px"
            style={{ clipPath: OCT, background: "rgba(111,227,242,0.75)" }}
          >
            <span
              className="flex h-[clamp(52px,7.5vh,62px)] items-center justify-between px-[clamp(16px,5vw,24px)] text-ink"
              style={{ clipPath: OCT, background: "#070b14" }}
            >
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#6fe3f2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7z" />
                <path d="M14 3v4h4" />
              </svg>
              <span className="whitespace-nowrap font-mono text-[clamp(13px,4vw,16px)] uppercase tracking-[0.18em]">
                Résumé
              </span>
              <span className="font-mono text-[17px] text-plasma">↗</span>
            </span>
          </a>
        </div>

        {/* ── footer ──────────────────────────────────────── */}
        <div className="relative mx-6 mt-5 h-px bg-line" aria-hidden="true" />
        <div className="relative flex items-center justify-between px-6 pb-6 pt-4">
          <span className="flex items-center gap-[10px] font-mono text-[12px] uppercase tracking-[0.16em] text-plasma">
            <span
              className="h-[7px] w-[7px] rounded-full bg-plasma shadow-[0_0_10px_var(--color-plasma)]"
              style={{ animation: "pulseRing 2.4s ease-out infinite" }}
            />
            System online
          </span>
          <span aria-hidden="true" className="flex items-end gap-[3px]">
            {[4, 8, 12, 16, 20].map((h, i) => (
              <span
                key={h}
                className="w-[3px] rounded-[1px] bg-plasma"
                style={{ height: h, opacity: 0.35 + i * 0.16 }}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
