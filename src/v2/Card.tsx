import { thumbOf, year, type Item } from "./data";

// 작업 카드: 통일 썸네일 + 반투명 막 + 바로가기 화살표
function Card({ item }: { item: Item }) {
  const { work, chapterText, token } = item;
  return (
    <a className="v2-card" href={`#/work/${work.id}`} style={{ "--kw": `var(${token})` } as React.CSSProperties}>
      <span className="v2-card__thumb">
        <img src={thumbOf(work)} alt="" loading="lazy" decoding="async" />
        <span className="v2-card__veil" aria-hidden="true">
          <span className="v2-card__go">
            <i>→</i>
            <em>자세히 보기</em>
          </span>
        </span>
      </span>
      <span className="v2-card__meta">
        <span className="v2-card__cat">{chapterText}</span>
        {work.client && <span className="v2-card__client">{work.client}</span>}
        {year(work) && <span className="v2-card__year">{year(work)}</span>}
      </span>
      <span className="v2-card__title">{work.title}</span>
      <span className="v2-card__sum">{work.summary}</span>
    </a>
  );
}

export default Card;
