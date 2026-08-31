import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const STAR_DENSITY = 1;

export default function Starfield() {
  const canvasRef = useRef(null);
  const stateRef = useRef({ stars: [], comets: [], mx: 0, my: 0, nextShoot: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth,
        h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(((w * h) / 9000) * STAR_DENSITY);
      const stars = [];
      for (let i = 0; i < count; i++) {
        const layer = i % 3;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: layer === 2 ? Math.random() * 1.3 + 0.7 : Math.random() * 0.8 + 0.3,
          s: (layer + 1) * 0.045,
          p: Math.random() * Math.PI * 2,
          tw: 0.6 + Math.random() * 1.6,
          hue:
            Math.random() > 0.9
              ? "169,139,255"
              : Math.random() > 0.6
              ? "111,227,242"
              : "255,255,255",
          layer,
        });
      }
      stateRef.current.stars = stars;
      stateRef.current.comets = [];
      stateRef.current.nextShoot = performance.now() + 1200;
    };

    const drawStars = (t) => {
      const w = window.innerWidth,
        h = window.innerHeight;
      const st = stateRef.current;
      ctx.clearRect(0, 0, w, h);
      const mx = st.mx || 0,
        my = st.my || 0;
      for (let i = 0; i < st.stars.length; i++) {
        const s = st.stars[i];
        s.y -= s.s;
        if (s.y < -2) {
          s.y = h + 2;
          s.x = Math.random() * w;
        }
        const px = s.x + mx * (s.layer + 1) * 5;
        const py = s.y + my * (s.layer + 1) * 5;
        const a = 0.32 + 0.5 * (0.5 + 0.5 * Math.sin((t / 900) * s.tw + s.p));
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + s.hue + "," + a.toFixed(3) + ")";
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (st.comets.length < 3 && t > st.nextShoot) {
        const speed = 4.2 + Math.random() * 2.6;
        st.comets.push({
          x: Math.random() * w * 0.75,
          y: Math.random() * h * 0.5,
          life: 0,
          span: 70 + Math.random() * 90,
          len: 80 + Math.random() * 110,
          vx: speed,
          vy: speed * (0.32 + Math.random() * 0.28),
          hue: Math.random() > 0.6 ? "169,139,255" : "111,227,242",
          w: 1 + Math.random() * 0.9,
        });
        st.nextShoot = t + 1800 + Math.random() * 3800;
      }
      for (let i = st.comets.length - 1; i >= 0; i--) {
        const s = st.comets[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        const fade = Math.max(0, 1 - s.life / s.span);
        const tailX = s.x - s.len,
          tailY = s.y - s.len * (s.vy / s.vx);
        const g = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        g.addColorStop(0, "rgba(" + s.hue + "," + (0.9 * fade).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + s.hue + ",0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = s.w;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,255,255," + (0.75 * fade).toFixed(3) + ")";
        ctx.arc(s.x, s.y, s.w * 0.9, 0, Math.PI * 2);
        ctx.fill();
        if (fade <= 0 || s.x > w + 140 || s.y > h + 140) st.comets.splice(i, 1);
      }
    };

    const onPointer = (e) => {
      stateRef.current.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      stateRef.current.my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);

    if (reduced) {
      drawStars(0);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      const loop = (t) => {
        drawStars(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", sizeCanvas);
      window.removeEventListener("pointermove", onPointer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
