import { CHAPTERS, coverImage, displayOrder, type Work } from "../data/chapters";

export type Item = { work: Work; chapter: string; chapterText: string; token: string };

// 그리드 순서: 디자인 → 제안서 → 기획, 챕터 안에서는 대표작 먼저
export const ITEMS: Item[] = CHAPTERS.flatMap((c) => displayOrder(c).map((i) => ({ work: c.works[i], chapter: c.id, chapterText: c.text, token: c.token })));

export const FILTERS = [
  { id: "all", label: "전체" },
  { id: "design", label: "디자인" },
  { id: "proposal", label: "제안서" },
  { id: "strategy", label: "기획" },
];

export const thumbOf = (w: Work) => coverImage(w);
/** 문서·인쇄물처럼 잘리면 안 되는 대표 이미지는 여백을 두고 전체를 보여 줌 */
export const isContain = (w: Work) => !w.images?.compare && (w.images?.frame === "doc" || w.images?.frame === "plain");
export const year = (w: Work) => w.period.split(" ")[0] || "";
