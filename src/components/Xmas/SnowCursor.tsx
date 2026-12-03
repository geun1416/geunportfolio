import { useEffect, useRef } from "react";
import "./SnowCursor.css";

// 크리스마스 시즌 마우스 커서: 눈송이 + 링크 위에서 빛남 + 클릭 시 반짝임 + 움직일 때 작은 눈송이 꼬리
const FLAKE = (
  <svg viewBox="-12 -12 24 24" aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((r) => (
      <g key={r} transform={`rotate(${r})`}>
        <line x1="0" y1="0" x2="0" y2="-10.5" />
        <line x1="0" y1="-6.5" x2="-2.6" y2="-9" />
        <line x1="0" y1="-6.5" x2="2.6" y2="-9" />
        <line x1="0" y1="-3.4" x2="-1.8" y2="-5" />
        <line x1="0" y1="-3.4" x2="1.8" y2="-5" />
      </g>
    ))}
  </svg>
);

function SnowCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const root = document.documentElement;
    root.classList.add("has-snow-cursor");
    let x = -100, y = -100, last = 0, lx = 0, ly = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const spawn = (cls: string, px: number, py: number, style: Partial<CSSStyleDeclaration> = {}, life = 900) => {
      const d = document.createElement("i");
      d.className = cls;
      d.style.left = `${px}px`;
      d.style.top = `${py}px`;
      Object.assign(d.style, style);
      document.body.appendChild(d);
      window.setTimeout(() => d.remove(), life);
      return d;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.classList.add("is-on");
      // 꼬리: 일정 거리 이상 움직였을 때만 작은 눈송이를 남김
      const now = performance.now();
      if (!reduce && now - last > 70 && Math.hypot(x - lx, y - ly) > 24) {
        last = now;
        lx = x;
        ly = y;
        const s = 0.35 + Math.random() * 0.3;
        const f = spawn("snow-trail", x, y, { ["--s" as string]: String(s), ["--r" as string]: `${Math.random() * 60}deg` } as Partial<CSSStyleDeclaration>);
        f.innerHTML = el.querySelector("svg")!.outerHTML;
      }
      const t = e.target as HTMLElement;
      el.classList.toggle("is-hover", !!t.closest?.("a, button, [role=button], .v2-card"));
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.classList.add("is-down");
      if (reduce) return;
      spawn("snow-ring", e.clientX, e.clientY, {}, 700);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + Math.random() * 0.4;
        const r = 26 + Math.random() * 18;
        spawn("snow-spark", e.clientX, e.clientY, { ["--dx" as string]: `${Math.cos(a) * r}px`, ["--dy" as string]: `${Math.sin(a) * r}px` } as Partial<CSSStyleDeclaration>, 800);
      }
    };
    const up = () => el.classList.remove("is-down");
    const leave = () => el.classList.remove("is-on");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      root.classList.remove("has-snow-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div className="snow-cursor" ref={ref} aria-hidden="true">
      {FLAKE}
      <span className="snow-cursor__sp snow-cursor__sp--a" />
      <span className="snow-cursor__sp snow-cursor__sp--b" />
      <span className="snow-cursor__sp snow-cursor__sp--c" />
    </div>
  );
}

export default SnowCursor;
