import { useEffect, useState } from "react";
import "./Xmas.css";

const COLORS = ["#E2434B", "#F4C24F", "#5FBF7F", "#F7F1E3", "#6FA8E8"];

// 인사 화면 위의 트리: 별이 은은하게 빛나고 전구가 하나씩 반짝임
export function XmasTree() {
  const bulbs = [
    [60, 58], [86, 66], [48, 80], [74, 88], [100, 92], [40, 106], [66, 112], [92, 118], [118, 120],
    [30, 136], [56, 142], [84, 146], [110, 148], [136, 146], [70, 128],
  ];
  return (
    <svg className="xtree" viewBox="0 0 160 190" aria-hidden="true">
      <defs>
        <radialGradient id="xglow">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="72" y="160" width="16" height="22" rx="2" className="xtree__trunk" />
      <path className="xtree__leaf" d="M80 30 C70 52 52 70 38 78 L122 78 C108 70 90 52 80 30Z" />
      <path className="xtree__leaf" d="M80 56 C68 82 44 102 26 112 L134 112 C116 102 92 82 80 56Z" />
      <path className="xtree__leaf" d="M80 88 C66 118 36 142 14 156 L146 156 C124 142 94 118 80 88Z" />
      <path className="xtree__tinsel" d="M50 74 Q80 90 112 76 M36 108 Q82 126 126 110 M22 152 Q80 170 140 152" />
      {bulbs.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.6" className="xtree__bulb" style={{ fill: COLORS[i % COLORS.length], animationDelay: `${(i * 0.37) % 2.4}s` }} />
      ))}
      <circle cx="80" cy="26" r="20" fill="url(#xglow)" className="xtree__halo" />
      <path className="xtree__star" d="M80 12 L84.5 22 L95 23 L87 30 L89.5 40.5 L80 35 L70.5 40.5 L73 30 L65 23 L75.5 22Z" />
    </svg>
  );
}

// 상단 메뉴 아래에 걸린 전구 줄
export function Garland() {
  const [n, setN] = useState(() => Math.ceil(window.innerWidth / 56));
  useEffect(() => {
    const on = () => setN(Math.ceil(window.innerWidth / 56));
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return (
    <div className="xgarland" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${i * 56 + 28}px`, background: COLORS[i % COLORS.length], color: COLORS[i % COLORS.length], animationDelay: `${((i * 7) % 11) * 0.23}s` }} />
      ))}
    </div>
  );
}
