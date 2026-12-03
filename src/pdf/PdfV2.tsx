import type { ReactNode } from "react";
import { type Chapter } from "../data/chapters";
import { ARCHIVE, COMPANIES } from "../data/archive";
import { EMAIL, SITE_URL, V2_FACTS, TOOL_GROUPS } from "../data/profile";
import { GROUPS, groupItems, thumbOf, type Item } from "../v2/data";
import { Sheet, Overview, DetailSheet } from "./PdfDoc";
import "../styles/reset.css";
import "../styles/common.css";
import "./pdf.css";

// 새 웹(v2)과 같은 묶음 구성으로 만드는 A4 가로 PDF
// 묶음 표지에 모든 작업 썸네일을 보여 주고, 대표작만 한 장씩 자세히 설명
const FEATURE: Record<string, number> = { shop: 6 }; // 묶음별 자세히 보여 줄 개수 (없으면 전부)
const DETAIL: Record<string, number> = { "kac-main": 0, "pal-home": 0 }; // 상세 장을 한 장 더 넣을 작업
const pad = (n: number) => String(n).padStart(2, "0");

/** Sheet 바닥글과 강조색에 묶음 이름을 쓰기 위한 가짜 챕터 */
const asChapter = (it: Item, label: string): Chapter => ({ id: it.chapter, text: label, sub: "", token: it.token, badges: [], desc: "", works: [] });

function PdfV2() {
  const pages: ((no: number) => ReactNode)[] = [];

  // 표지
  pages.push((no) => (
    <Sheet no={no} className="cover2">
      <p className="cover2__label">Web · Visual Designer — Portfolio 2026</p>
      <h1 className="cover2__name">
        Kim Jieun <span>김지은</span>
      </h1>
      <p className="cover2__title">
        상세페이지부터 웹 화면까지,
        <br />
        보기 좋고 이해하기 쉽게 디자인합니다.
      </p>
      <p className="cover2__desc">
        2016년 웹디자인으로 시작해 퍼블리싱을 배우며 디자인한 화면을 직접 구현해 왔습니다.
        <br />
        실무와 대학 공부를 병행하며 디자인과 코딩을 더 깊이 익혔고,
        <br />
        팀장으로 기획부터 디자인, 퍼블리싱까지 이끌어 왔습니다.
      </p>
      <p className="cover2__mail">{EMAIL}</p>
    </Sheet>
  ));

  // About
  pages.push((no) => (
    <Sheet no={no} className="about2">
      <p className="eyebrow">About</p>
      <h2 className="about__title">
        웹 화면부터 인쇄물, 제안서까지
        <br />
        보이는 것은 모두 디자인합니다.
      </h2>
      <p className="about__desc">
        웹디자인으로 시작해 퍼블리싱, 화면 기획, 제안서와 산출물 문서까지 맡아 왔습니다. 복잡한 내용을 정리해 한눈에 보이는 화면과 문서로 만드는 일을 합니다.
      </p>
      <ul className="about2__facts">
        {V2_FACTS.map((f) => (
          <li key={f.value}>
            <strong>{f.value}</strong>
            <span>{f.label}</span>
          </li>
        ))}
      </ul>
      <ul className="about2__do">
        <li>
          <span>01</span>
          <strong>웹 · 모바일 화면</strong>
          <p>홈페이지, 관리자 화면, 예약 서비스의 화면 구조를 잡고 디자인한 뒤 직접 퍼블리싱합니다.</p>
        </li>
        <li>
          <span>02</span>
          <strong>상세페이지 · 홍보물</strong>
          <p>상세페이지, 배너, 포스터, 리플렛, 카드뉴스까지 브랜드와 행사에 필요한 디자인을 만듭니다.</p>
        </li>
        <li>
          <span>03</span>
          <strong>제안서 · 산출물 문서</strong>
          <p>사업 제안서와 발표 자료, 프로젝트 산출물을 한눈에 읽히는 문서로 정리합니다.</p>
        </li>
      </ul>
      <div className="about2__bottom">
        <dl className="about2__tools">
          {TOOL_GROUPS.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.items.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
        <ul className="about2__exp">
          {COMPANIES.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong>
              <span>{c.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  ));

  // 묶음마다: 표지(전체 썸네일) → 대표작 한 장씩
  GROUPS.forEach((g, gi) => {
    const items = groupItems(g);
    const featured = items.slice(0, FEATURE[g.id] ?? items.length);
    const ch = asChapter(items[0], g.title);
    pages.push((no) => (
      <Sheet no={no} chapter={ch} className="gc">
        <div className="gc__head">
          <p className="gc__no">{pad(gi + 1)}</p>
          <h2 className="gc__title">{g.title}</h2>
          {g.period && <p className="gc__period">{g.period}</p>}
          <p className="gc__lead">{g.lead}</p>
          {g.flow && <p className="gc__flow">{g.flow}</p>}
          {featured.length < items.length && <p className="gc__hint">이 중 앞의 {featured.length}개를 다음 장부터 자세히 소개합니다. 나머지는 웹 포트폴리오에서 보실 수 있습니다.</p>}
        </div>
        <div className="gc__grid" data-n={items.length > 12 ? "many" : items.length > 6 ? "mid" : "few"}>
          {items.map((it, i) => (
            <figure key={it.work.id} className={i < featured.length ? "is-feat" : ""}>
              <div className="gc__img">
                <img src={thumbOf(it.work)} alt="" />
              </div>
              <figcaption>
                <span>{pad(i + 1)}</span>
                {it.work.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Sheet>
    ));
    featured.forEach((it, wi) => {
      const c = asChapter(it, g.title);
      pages.push((no) => (
        <Sheet no={no} chapter={c}>
          <Overview w={it.work} index={wi} chapter={c} />
        </Sheet>
      ));
      if (it.work.id in DETAIL)
        pages.push((no) => (
          <Sheet no={no} chapter={c}>
            <DetailSheet w={it.work} index={wi} page={DETAIL[it.work.id]} />
          </Sheet>
        ));
    });
  });

  // Archive
  pages.push((no) => (
    <Sheet no={no} className="arch">
      <div className="arch__head">
        <p className="eyebrow">Archive</p>
        <h2>2016 — 2026</h2>
        <p>2016년부터 이어 온 웹·모바일·상세페이지 디자인과 퍼블리싱 작업입니다. 쇼핑몰 상세페이지, 홈페이지, 예약 서비스, QR 출입, 앱까지 여러 분야의 화면을 만들었습니다.</p>
      </div>
      <ul className="arch__list">
        {ARCHIVE.map((a, i) => [
          i === 0 || ARCHIVE[i - 1].company !== a.company ? (
            <li key={`c-${a.company}`} className="arch__company">
              <strong>{COMPANIES.find((c) => c.id === a.company)?.name}</strong>
              <span>{COMPANIES.find((c) => c.id === a.company)?.period}</span>
            </li>
          ) : null,
          <li key={a.title}>
            <span className="arch__year">{a.year}</span>
            <span className="arch__thumb">{a.thumb && <img src={`/works/archive/${a.thumb}.webp`} alt="" />}</span>
            <span className="arch__name">
              {a.title}
              {a.client && <em>{a.client}</em>}
            </span>
            <span className="arch__role">{a.role.join(" · ")}</span>
          </li>,
        ])}
      </ul>
    </Sheet>
  ));

  // Contact
  pages.push((no) => (
    <Sheet no={no} className="end">
      <p className="eyebrow">Contact</p>
      <h2 className="end__title">함께 일할 기회를 기다립니다.</h2>
      <a className="end__mail" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="end__web">
        <img src="/pdf/qr.svg" alt="웹 포트폴리오 QR 코드" />
        <div>
          <p>웹 포트폴리오</p>
          <a href={SITE_URL}>{SITE_URL.replace("https://", "").replace(/\/$/, "")}</a>
          <span>여기에 담지 못한 작업과 실제로 움직이는 이벤트 페이지는 웹에서 보실 수 있습니다.</span>
        </div>
      </div>
    </Sheet>
  ));

  return <main className="pdf">{pages.map((p, i) => <div key={i}>{p(i + 1)}</div>)}</main>;
}

export default PdfV2;
