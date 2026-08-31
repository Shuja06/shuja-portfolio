import { useEffect, useState } from "react";

export function useScrollState(sectionIds) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const syncActive = () => {
      const mid = window.innerHeight * 0.42;
      let current = null;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid * 0.6) current = s.id;
      });
      setActiveId(current);
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (y / h) * 100) : 0);
      syncActive();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let spy;
    if ("IntersectionObserver" in window && sections.length) {
      spy = new IntersectionObserver(() => syncActive(), {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0, 0.15, 0.5],
      });
      sections.forEach((s) => spy.observe(s));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (spy) spy.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { scrolled, progress, activeId };
}
