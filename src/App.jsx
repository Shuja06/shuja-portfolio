import { useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import { prefersReducedMotion } from "./hooks/useReducedMotion";
import Cursor from "./components/Cursor";
import Starfield from "./components/Starfield";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // Starts true when the intro is skipped, so the shell is never painted
  // hidden for the frame before the preloader's effect can say so.
  const [ready, setReady] = useState(prefersReducedMotion);

  // On a reload, start at the hero. A leftover hash (e.g. #work from the
  // "See the work" button) would otherwise make the browser jump to that
  // section. Fresh visits still honour a shared deep link.
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    if (nav?.type !== "reload") return;

    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    // after layout, so it overrides the browser's own hash jump
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }, []);

  return (
    <>
      <Preloader onReveal={() => setReady(true)} />

      {/* `inert` while the boot sequence plays: the page is fully rendered
          underneath so fonts, images and layout are settled by the time it is
          revealed, but nothing in it should be focusable or clickable yet. */}
      <div
        className="app-shell relative isolate min-h-screen bg-void"
        data-ready={ready ? "" : undefined}
        inert={!ready}
      >
        <Starfield />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(58% 42% at 78% 4%, rgba(169,139,255,0.16), transparent 70%), radial-gradient(50% 38% at 8% 22%, rgba(111,227,242,0.10), transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[38vh]"
          style={{ background: "linear-gradient(to top, var(--color-void), transparent)" }}
        />

        <Header />

        <main id="top" className="relative z-10">
          <Hero />
          <Marquee />
          <About />
          <Stats />
          <Projects />
          <Stack />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Outside the shell: the shell fades from opacity 0, which would take
          the drawn cursor down with it and trap its z-index in a new stacking
          context. Out here it stays visible over the boot sequence. */}
      <Cursor />
    </>
  );
}

export default App;
