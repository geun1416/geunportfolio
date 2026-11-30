import { useEffect, useState } from "react";
import { setScrollLocked } from "../../lib/scroll";
import "./Lightbox.css";

// 이미지를 눌렀을 때 화면 가득 보여 줌. 여러 장이면 좌우로 넘겨 봄
type Item = { src: string; caption: string };
type Open = { items: Item[]; start: number; title?: string };

export const openLightbox = (src: string, caption: string) =>
  window.dispatchEvent(new CustomEvent<Open>("lightbox:open", { detail: { items: [{ src, caption }], start: 0 } }));

export const openGallery = (items: Item[], start = 0, title?: string) =>
  window.dispatchEvent(new CustomEvent<Open>("lightbox:open", { detail: { items, start, title } }));

function Lightbox() {
  const [state, setState] = useState<Open | null>(null);
  const [i, setI] = useState(0);
  const [tall, setTall] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<Open>).detail;
      setState(d);
      setI(d.start);
      setTall(false);
    };
    window.addEventListener("lightbox:open", onOpen);
    return () => window.removeEventListener("lightbox:open", onOpen);
  }, []);

  const n = state?.items.length ?? 0;
  const go = (d: number) => (setTall(false), setI((v) => (v + d + n) % n));

  useEffect(() => {
    document.documentElement.classList.toggle("lb-open", !!state);
    setScrollLocked(!!state);
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setState(null);
      if (n > 1 && e.key === "ArrowRight") go(1);
      if (n > 1 && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, n]);

  if (!state) return null;
  const item = state.items[i];
  const close = () => setState(null);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={state.title ?? item.caption} onClick={close}>
      <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
        {/* 세로로 아주 긴 이미지(상세페이지)는 폭을 맞추고 안에서 스크롤 */}
        <div className={`lightbox__scroll${tall ? " is-tall" : ""}`} data-lenis-prevent>
          <img key={item.src} src={item.src} alt={item.caption} onLoad={(e) => setTall(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth > 2.2)} />
        </div>
        <figcaption>
          {state.title && <strong>{state.title}</strong>}
          <span>{item.caption}</span>
          {n > 1 && (
            <em>
              {i + 1} / {n}
            </em>
          )}
        </figcaption>
      </figure>
      {n > 1 && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="이전 이미지">
            ‹
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="다음 이미지">
            ›
          </button>
        </>
      )}
      <button type="button" className="lightbox__close" onClick={close} aria-label="닫기">
        ×
      </button>
    </div>
  );
}

export default Lightbox;
