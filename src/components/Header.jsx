import { useState } from "react";
import { useScrollState } from "../hooks/useScrollState";
import MobileMenu from "./MobileMenu";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, progress, activeId } = useScrollState(NAV_ITEMS.map((n) => n.id));

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[2px] shadow-[0_0_12px_rgba(111,227,242,0.6)]"
        style={{
          width: progress + "%",
          background: "linear-gradient(90deg, var(--color-plasma), var(--color-nova))",
        }}
      />

      <header
        className={
          "sticky top-0 border-b transition-[background-color,border-color,backdrop-filter] duration-300 " +
          // lift above the scroll-progress bar (z-60) while the menu is open
          (menuOpen ? "z-[90]" : "z-50")
        }
        style={{
          background: scrolled ? "rgba(5,7,15,0.72)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottomColor: scrolled ? "var(--color-line)" : "transparent",
        }}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-5 px-[clamp(18px,4.5vw,44px)]"
        >
          <a href="#top" className="flex items-center gap-[11px] text-ink">
            <span aria-hidden="true" className="relative grid h-[26px] w-[26px] place-items-center">
              <span className="absolute inset-0 rounded-full border-[1.5px] border-plasma opacity-80" />
              <span
                className="absolute -inset-[5px] rounded-full border border-dashed border-line-2"
                style={{ animation: "spinSlow 14s linear infinite" }}
              />
              <span className="h-[6px] w-[6px] rounded-full bg-plasma shadow-[0_0_10px_var(--color-plasma)]" />
            </span>
            <span className="font-mono text-[13px] font-medium tracking-[0.08em] uppercase">
              Shuja Ali
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-[26px]">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={"#" + item.id}
                    className="nav-link"
                    data-active={active ? "" : undefined}
                  >
                    <span className="nav-dot" />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-[10px]">
            <a
              href="/uploads/Resume.pdf"
              target="_blank"
              rel="noopener"
              className="hidden lg:inline-flex items-center gap-2 h-9 px-[15px] rounded-full border border-line-2 font-mono text-[11.5px] tracking-[0.08em] uppercase text-muted transition-colors hover:text-ink hover:border-plasma hover:bg-plasma/8"
            >
              Résumé
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="grid lg:hidden h-[38px] w-[38px] place-items-center gap-1 rounded-full border border-line-2"
            >
              <span className="block h-[1.5px] w-[14px] bg-ink" />
              <span className="block h-[1.5px] w-[14px] bg-ink" />
            </button>
          </div>
        </nav>

        {menuOpen && (
          <MobileMenu
            items={NAV_ITEMS}
            activeId={activeId}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </header>
    </>
  );
}
