import { useEffect, useRef } from "react";

// 화면 전체에 은은하게 내리는 눈. 클릭을 막지 않고, 움직임 줄이기 설정이면 표시하지 않음
function Snow({ sparkle = true }: { sparkle?: boolean }) {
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
    // 금빛 반짝이: 제자리에서 천천히 켜졌다 꺼짐
    const sparks = Array.from({ length: sparkle ? Math.round(count / 3) : 0 }, () => ({ x: Math.random() * w, y: Math.random() * h, p: Math.random() * Math.PI * 2, sp: 0.012 + Math.random() * 0.02, r: 3 + Math.random() * 4 }));
    const star = (x: number, y: number, r: number, a: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(244,194,79,${a})`;
      ctx.shadowColor = "rgba(255,214,120,0.9)";
      ctx.shadowBlur = 8 * a;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.fill();
      ctx.restore();
    };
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
      for (const s of sparks) {
        s.p += s.sp;
        const a = Math.max(0, Math.sin(s.p));
        if (s.p > Math.PI * 2) {
          s.p = 0;
          s.x = Math.random() * w;
          s.y = Math.random() * h;
        }
        if (a > 0.02) star(s.x, s.y, s.r * (0.6 + a * 0.4), a * 0.9);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [sparkle]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 210, pointerEvents: "none" }} />;
}

export default Snow;
