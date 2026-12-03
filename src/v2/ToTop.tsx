import { useEffect, useState } from "react";

// 어느 정도 내려가면 오른쪽 아래에 나타나고, 누르면 맨 위로 부드럽게 이동
function ToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button type="button" className={`v2-top${show ? " is-show" : ""}`} onClick={go} aria-label="맨 위로" tabIndex={show ? 0 : -1}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
      <span>TOP</span>
    </button>
  );
}

export default ToTop;
