import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS } from "../../data/chapters";
import "./Intro.css";

gsap.registerPlugin(ScrollTrigger);

const NAME = "Kim Jieun";

function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  // 문구 중 '디자인하고,'에 챕터 색
  const word: number = 1;

  useEffect(() => {
    const section = sectionRef.current!;
    const q = gsap.utils.selector(section);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        // 첫 진입 (인사 화면이 있으면 들어간 뒤에 재생)
        const waiting = document.documentElement.classList.contains("is-entering");
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, paused: waiting, delay: waiting ? 0.35 : 0 });
        if (waiting) window.addEventListener("site:enter", () => tl.play(), { once: true });
        // 한 번에 짧게 나타남 (글자별 등장은 기다리는 시간이 길어서 뺌)
        tl.from(q(".intro__main, .intro__keywords"), { autoAlpha: 0, y: 14, duration: 0.7 }).from(q(".intro__scroll"), { autoAlpha: 0, duration: 0.5 }, 0.3);
      }

      // 스크롤 시 내용이 살짝 위로 밀리며 흐려짐
      gsap.to(innerRef.current, {
        y: -60,
        autoAlpha: 0.15,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const goTo = (i: number) => window.dispatchEvent(new CustomEvent("chapter:goto", { detail: { chapter: i, panel: 0 } }));

  return (
    <section className="intro" ref={sectionRef}>
      <span className="intro__crop intro__crop--tl" />
      <span className="intro__crop intro__crop--tr" />
      <span className="intro__crop intro__crop--bl" />
      <span className="intro__crop intro__crop--br" />

      <div className="intro__top">Portfolio 2026</div>

      <div className="intro__inner" ref={innerRef}>
        <div className="intro__main">
          <p className="intro__label">UI/UX · Visual Designer · Since 2019</p>
          <h1 className="intro__name">
            <span className="intro__name-en" aria-label={NAME}>
              {NAME.split("").map((c, i) => (
                <span className="intro__char" key={i} aria-hidden="true">
                  {c === " " ? " " : c}
                </span>
              ))}
            </span>
            <span className="intro__name-kr">김지은</span>
          </h1>
          <p className="intro__title">
            <em className={`intro__word intro__word--plan${word === 0 ? " is-on" : ""}`}>기획하고,</em>{" "}
            <em className={`intro__word intro__word--design${word === 1 ? " is-on" : ""}`}>디자인하고,</em>{" "}
            <em className={`intro__word intro__word--persuade${word === 2 ? " is-on" : ""}`}>설득합니다.</em>
          </p>
          <p className="intro__desc">복잡한 이야기를 한 장으로 정리합니다.</p>
        </div>

        <nav className="intro__keywords" aria-label="역량 바로가기 (모바일)">
          {CHAPTERS.map((p, i) => (
            <button type="button" className="intro__keyword" key={p.text} style={{ color: `var(${p.token})` }} onClick={() => goTo(i)}>
              <span className="intro__keyword-text">{p.text}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="intro__scroll">
        <span>Scroll</span>
        <div className="intro__scroll-line" />
      </div>
    </section>
  );
}

export default Intro;
