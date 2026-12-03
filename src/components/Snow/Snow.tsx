import { useEffect, useRef } from "react";

// 화면 전체에 은은하게 내리는 눈. 클릭을 막지 않고, 움직임 줄이기 설정이면 표시하지 않음
function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = Math.round(Math.min(70, (w * h) / 20000));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2,
      v: 0.25 + Math.random() * 0.6,
      s: Math.random() * Math.PI * 2,
      a: 0.3 + Math.random() * 0.4,
    }));
    const color = () => (document.documentElement.dataset.theme === "dark" ? "230,236,242" : "176,190,204");
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const c = color();
      for (const f of flakes) {
        f.y += f.v;
        f.s += 0.01;
        f.x += Math.sin(f.s) * 0.3;
        if (f.y > h + 5) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${f.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 210, pointerEvents: "none" }} />;
}

export default Snow;
