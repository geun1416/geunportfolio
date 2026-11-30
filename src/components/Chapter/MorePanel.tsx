import { coverImage, fullTitle, workGallery, type Work } from "../../data/chapters";
import { openGallery } from "../Lightbox/Lightbox";

type Props = { items: { work: Work; index: number; no: number }[] };

// 대표작이 아닌 작업을 한 장에 카드로 모아 보여 줌. 카드를 누르면 이미지 전체를 넘겨 봄
function MorePanel({ items }: Props) {
  const note = items.find((x) => x.work.note)?.work.note;
  return (
    <article className="chapter__panel work work--more" aria-label="그 밖의 작업">
      <header className="work__mini">
        <span className="work__mini-title">그 밖의 작업</span>
        <span className="work__mini-tag">More works · {String(items.length).padStart(2, "0")}</span>
      </header>
      <ul className="more__grid" style={{ "--n": items.length } as React.CSSProperties}>
        {items.map(({ work, no }) => {
          const gallery = workGallery(work);
          const thumb = coverImage(work);
          const open = () => gallery.length && openGallery(gallery, 0, fullTitle(work));
          return (
            <li key={work.id}>
              <button type="button" className="more__card" onClick={open} aria-label={`${fullTitle(work)} 이미지 ${gallery.length}장 보기`}>
                <span className={`more__thumb more__thumb--${work.images?.frame ?? "screen"}`}>
                  {thumb ? <img src={thumb} alt="" loading="lazy" decoding="async" /> : <span className="more__empty">이미지 준비 중</span>}
                </span>
                <span className="more__body">
                  <span className="more__top">
                    <span className="more__no">{String(no).padStart(2, "0")}</span>
                    {work.client && <span className="more__client">{work.client}</span>}
                  </span>
                  <span className="more__title">{work.title}</span>
                  <span className="more__role">{work.role}</span>
                  <span className="more__summary">{work.summary}</span>
                  <span className="more__cta">
                    이미지 {gallery.length}장 보기 <span aria-hidden="true">→</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {note && <p className="work__note more__note">{note}</p>}
    </article>
  );
}

export default MorePanel;
