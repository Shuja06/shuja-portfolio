import { useEffect, useRef, useState } from "react";

export function useOnScreen(options) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08, ...options }
    );
    io.observe(el);

    const backstop = setTimeout(() => setVisible(true), 2500);

    return () => {
      io.disconnect();
      clearTimeout(backstop);
    };
  }, [options]);

  return [ref, visible];
}
