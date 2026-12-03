import { useEffect } from "react";
import type { Detail } from "../data/chapters";
import { ITEMS, groupOf, isContain, thumbOf } from "./data";

type Props = { id: string };

// 작업 페이지: 짧은 설명 → 큰 이미지를 세로로 이어서 → 이전·다음 작업
function WorkPage({ id }: Props) {
  const idx = ITEMS.findIndex((x) => x.work.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (idx < 0)
    return (
      <main className="v2-wrap v2-page">
        <p>작업을 찾을 수 없습니다.</p>
        <a href="#/work">← 전체 작업</a>
      </main>
    );

  const { work: w, chapterText, token } = ITEMS[idx];
  const grp = groupOf(w.id);
  const img = w.images;
  const prev = ITEMS[(idx - 1 + ITEMS.length) % ITEMS.length];
  const next = ITEMS[(idx + 1) % ITEMS.length];

  // 보여 줄 이미지 묶음: 대표(또는 전·후) → 상세 장들 → 그 밖의 작업
  const groups: { title?: string; layout?: string; items: Detail[] }[] = [];
  if (img?.compare) groups.push({ items: [{ src: img.compare.before, caption: "개편 전" }, { src: img.compare.after, caption: "개편 후" }] });
  else if (img?.main) groups.push({ items: [{ src: img.main, caption: "", frame: img.frame }] });
  if (img?.pages) {
    // 대표작으로 고른 장을 먼저, 나머지는 그 뒤에
    const first = w.featured?.pages ?? [];
    const order = [...first, ...img.pages.map((_, i) => i).filter((i) => !first.includes(i))];
    order.forEach((i) => groups.push({ title: img.pages![i].title, layout: img.pages![i].layout, items: img.pages![i].items }));
  }
  else if (img?.details?.length) groups.push({ title: "상세", items: img.details });
  // 같은 이미지가 대표와 상세에 겹치면 한 번만
  const seen = new Set<string>();
  groups.forEach((g) => (g.items = g.items.filter((d) => (seen.has(d.src) ? false : (seen.add(d.src), true)))));
  if (w.extras?.length) groups.push({ title: "그 밖의 작업", items: w.extras.map((x) => ({ src: x.src, caption: x.caption, frame: "plain" as const })) });

  return (
    <main className="v2-page" style={{ "--kw": `var(${token})` } as React.CSSProperties}>
      <div className="v2-wrap">
        <a className="v2-back" href="#/work">
          <span aria-hidden="true">←</span> 전체 작업
        </a>
        <header className="v2-ph">
          <p className="v2-ph__tags">
            <span>{chapterText}</span>
            {w.client && <span>{w.client}</span>}
            {grp && (
              <a className="v2-ph__proj" href={`#/group/${grp.id}`}>
                {grp.title} 작업 모두 보기 <i aria-hidden="true">→</i>
              </a>
            )}
          </p>
          <h1 className="v2-ph__title">{w.title}</h1>
          <p className="v2-ph__sum">{w.summary}</p>
          <dl className="v2-ph__meta">
            {w.period && (
              <div>
                <dt>기간</dt>
                <dd>{w.period}</dd>
              </div>
            )}
            <div>
              <dt>역할</dt>
              <dd>{w.role}</dd>
            </div>
            {w.tools && (
              <div>
                <dt>툴</dt>
                <dd>{w.tools}</dd>
              </div>
            )}
            <div>
              <dt>결과물</dt>
              <dd>{w.result}</dd>
            </div>
          </dl>
          {(w.problem || w.approach) && (
            <div className="v2-ph__story">
              {w.problem && (
                <div>
                  <h2>상황</h2>
                  <p>{w.problem}</p>
                </div>
              )}
              {w.approach && (
                <div>
                  <h2>한 일</h2>
                  <p>{w.approach}</p>
                </div>
              )}
            </div>
          )}
          {(w.link || w.note) && (
            <div className="v2-ph__foot">
              {w.link && (
                <a className="v2-btn" href={w.link.url} target="_blank" rel="noopener noreferrer">
                  {w.link.label} <span aria-hidden="true">↗</span>
                </a>
              )}
              {w.note && <p className="v2-note">{w.note}</p>}
            </div>
          )}
        </header>
      </div>

      <div className="v2-gallery">
        {groups.filter((g) => g.items.length).map((g, gi) => {
          const tall = g.items.filter((d) => d.fit === "width");
          const many = g.items.length > 1;
          return (
            <section className="v2-gal v2-wrap" key={gi}>
              {g.title && <h2 className="v2-gal__title">{g.title}</h2>}
              {/* 긴 상세페이지는 가운데에 원래 폭 그대로, 나머지는 크게 */}
              {g.layout === "pair" && tall.length > 1 ? (
                <div className="v2-pair">
                  {tall.map((d) => (
                    <figure className="v2-pair__item" key={d.src}>
                      <img src={d.src} alt={d.caption} loading="lazy" decoding="async" />
                      <figcaption>{d.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : tall.length > 0 ? (
                <figure className="v2-fig v2-fig--tall">
                  <img src={tall[0].src} alt={tall[0].caption} loading="lazy" decoding="async" />
                </figure>
              ) : g.layout === "masonry" ? (
                <div className="v2-masonry">
                  {[g.items.filter((d) => d.col !== 2), g.items.filter((d) => d.col === 2)].map((col, ci) => (
                    <div className="v2-masonry__col" key={ci}>
                      {col.map((d) => (
                        <figure className="v2-fig is-contain" key={d.src}>
                          <img src={d.src} alt={d.caption || w.title} loading="lazy" decoding="async" />
                          {d.caption && <figcaption>{d.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`v2-gal__grid${many ? " is-many" : ""}${g.items.length === 3 || g.layout === "feature-top" ? " is-lead" : ""}`}>
                  {g.items.map((d) => (
                    <figure className={`v2-fig${d.frame === "plain" || d.frame === "doc" || d.fit === "contain" ? " is-contain" : ""}`} key={d.src}>
                      <img src={d.src} alt={d.caption || w.title} loading="lazy" decoding="async" />
                      {d.caption && <figcaption>{d.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <nav className="v2-pn v2-wrap" aria-label="다른 작업">
        {[
          { x: prev, label: "이전 작업" },
          { x: next, label: "다음 작업" },
        ].map(({ x, label }) => (
          <a key={label} className="v2-pn__item" href={`#/work/${x.work.id}`}>
            <span className={`v2-pn__thumb${isContain(x.work) ? " is-contain" : ""}`}>{thumbOf(x.work) && <img src={thumbOf(x.work)} alt="" loading="lazy" />}</span>
            <span className="v2-pn__label">{label}</span>
            <span className="v2-pn__title">{x.work.title}</span>
          </a>
        ))}
      </nav>
    </main>
  );
}

export default WorkPage;
