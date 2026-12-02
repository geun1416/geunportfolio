import { useEffect, useState } from "react";
import { ARCHIVE, COMPANIES } from "../data/archive";
import { EMAIL, FACTS, TOOLS } from "../data/profile";
import { FILTERS, ITEMS, isContain, thumbOf, year } from "./data";

type Props = { section: string };

function Home({ section }: Props) {
  const [filter, setFilter] = useState("all");
  const list = filter === "all" ? ITEMS : ITEMS.filter((x) => x.chapter === filter);

  // #/about 처럼 들어오면 해당 위치로, 아니면 맨 위로
  useEffect(() => {
    const el = section && document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [section]);

  return (
    <main>
      <section className="v2-hero v2-wrap">
        <p className="v2-eyebrow">Web · Visual Designer — Kim Jieun 김지은</p>
        <h1 className="v2-hero__title">
          상세페이지부터 웹 화면까지,
          <br />
          보기 좋고 이해하기 쉽게 디자인합니다.
        </h1>
        <p className="v2-hero__desc">
          2016년 상세페이지 디자인으로 시작해 웹·모바일 화면, 홍보물, 제안서까지 만들어 왔습니다.{" "}
          <br />
          화면 구조를 기획하고 직접 퍼블리싱까지 할 수 있어, 실제로 만들어지는 디자인을 합니다.
        </p>
        <div className="v2-hero__cta">
          <a className="v2-btn v2-btn--solid" href="#/work">
            작업 보기 <span aria-hidden="true">↓</span>
          </a>
          <a className="v2-btn" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      </section>

      <section className="v2-work v2-wrap" id="work">
        <div className="v2-sec-head">
          <h2>Selected Work</h2>
          <div className="v2-filter" role="tablist" aria-label="작업 분류">
            {FILTERS.map((f) => {
              const n = f.id === "all" ? ITEMS.length : ITEMS.filter((x) => x.chapter === f.id).length;
              return (
                <button type="button" role="tab" aria-selected={filter === f.id} key={f.id} className={filter === f.id ? "is-on" : undefined} onClick={() => setFilter(f.id)}>
                  {f.label} <span>{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="v2-grid">
          {list.map(({ work, chapterText, token }) => {
            const thumb = thumbOf(work);
            return (
              <li key={work.id}>
                <a className="v2-card" href={`#/work/${work.id}`} style={{ "--kw": `var(${token})` } as React.CSSProperties}>
                  <span className={`v2-card__thumb${isContain(work) ? " is-contain" : ""}`}>
                    {thumb && <img src={thumb} alt="" loading="lazy" decoding="async" />}
                  </span>
                  <span className="v2-card__meta">
                    <span className="v2-card__cat">{chapterText}</span>
                    {work.client && <span className="v2-card__client">{work.client}</span>}
                    {year(work) && <span className="v2-card__year">{year(work)}</span>}
                  </span>
                  <span className="v2-card__title">
                    {work.title} <i aria-hidden="true">→</i>
                  </span>
                  <span className="v2-card__sum">{work.summary}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="v2-about v2-wrap" id="about">
        <h2 className="v2-about__label">About</h2>
        <div className="v2-about__body">
          <p className="v2-about__lead">웹 화면부터 인쇄물, 제안서까지 보이는 것은 모두 디자인합니다.</p>
          <p className="v2-about__text">
            상세페이지와 웹 디자인으로 시작해 화면 기획과 제안서 디자인까지 맡아 왔습니다. 복잡한 내용을 정리해 한눈에 보이는 화면과 문서로 만드는 일을 합니다.
          </p>
          <ul className="v2-facts">
            {FACTS.map((f) => (
              <li key={f.value}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
          <p className="v2-tools">
            <span>Tools</span>
            {TOOLS.join("  ·  ")}
          </p>
        </div>
      </section>

      <section className="v2-exp v2-wrap" id="experience">
        <h2 className="v2-about__label">Experience</h2>
        <div className="v2-exp__body">
          {COMPANIES.map((c) => (
            <div className="v2-exp__co" key={c.id}>
              <div className="v2-exp__co-head">
                <strong>{c.name}</strong>
                <span>{c.period}</span>
              </div>
              <ul>
                {ARCHIVE.filter((a) => a.company === c.id).map((a) => (
                  <li key={a.title}>
                    <span className="v2-exp__year">{a.year}</span>
                    <span className="v2-exp__title">
                      {a.title}
                      {a.client && <em>{a.client}</em>}
                    </span>
                    <span className="v2-exp__role">{a.role.join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="v2-contact v2-wrap" id="contact">
        <p className="v2-eyebrow">Contact</p>
        <a className="v2-contact__mail" href={`mailto:${EMAIL}`}>
          {EMAIL} <span aria-hidden="true">↗</span>
        </a>
        <p className="v2-contact__foot">© 2026 Kim Jieun</p>
      </section>
    </main>
  );
}

export default Home;
