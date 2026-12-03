import { useEffect } from "react";
import { ARCHIVE, COMPANIES } from "../data/archive";
import { EMAIL, V2_FACTS, TOOL_GROUPS } from "../data/profile";
import Card from "./Card";
import GroupHead from "./GroupHead";
import { GROUPS, SHOW, groupItems } from "./data";

type Props = { section: string };

function Home({ section }: Props) {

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
          2016년 웹디자인으로 시작해 퍼블리싱을 배우며 디자인한 화면을 직접 구현해 왔습니다.{" "}
          <br />
          실무와 대학 공부를 병행하며 디자인과 코딩을 더 깊이 익혔고,{" "}
          <br />
          팀장으로 기획부터 디자인, 퍼블리싱까지 이끌어 왔습니다.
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
        </div>
        {GROUPS.map((g) => {
          const items = groupItems(g);
          const n = g.show ?? SHOW;
          const more = items.length - n;
          return (
            <section className="v2-group" key={g.id} id={`g-${g.id}`} aria-label={g.title}>
              <GroupHead g={g} />
              <ul className="v2-grid">
                {items.slice(0, n).map((it) => (
                  <li key={it.work.id}>
                    <Card item={it} />
                  </li>
                ))}
              </ul>
              {more > 0 && (
                <a className="v2-group__more" href={`#/group/${g.id}`}>
                  {g.title} 작업 {more}개 더 보기 <span aria-hidden="true">→</span>
                </a>
              )}
            </section>
          );
        })}
      </section>

      <section className="v2-about v2-wrap" id="about">
        <h2 className="v2-about__label">About</h2>
        <div className="v2-about__body">
          <p className="v2-about__lead">웹 화면부터 인쇄물, 제안서까지 보이는 것은 모두 디자인합니다.</p>
          <p className="v2-about__text">
            웹디자인으로 시작해 퍼블리싱, 화면 기획, 제안서와 산출물 문서까지 맡아 왔습니다. 복잡한 내용을 정리해 한눈에 보이는 화면과 문서로 만드는 일을 합니다.
          </p>
          <ul className="v2-facts">
            {V2_FACTS.map((f) => (
              <li key={f.value}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
          <dl className="v2-tools">
            {TOOL_GROUPS.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items.join("  ·  ")}</dd>
              </div>
            ))}
          </dl>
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
