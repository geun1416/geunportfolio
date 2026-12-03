import { CHAPTERS, coverImage, displayOrder, type Work } from "../data/chapters";

export type Item = { work: Work; chapter: string; chapterText: string; token: string };

// 그리드 순서: 디자인 → 제안서 → 기획, 챕터 안에서는 대표작 먼저
const ALL: Item[] = CHAPTERS.flatMap((c) => displayOrder(c).map((i) => ({ work: c.works[i], chapter: c.id, chapterText: c.text, token: c.token })));


// 목록용 썸네일: 같은 배경·구도로 만든 통일 썸네일
export const thumbOf = (w: Work) => `/works/${w.id}/thumb.webp`;
export const coverOf = (w: Work) => coverImage(w);
/** 문서·인쇄물처럼 잘리면 안 되는 대표 이미지는 여백을 두고 전체를 보여 줌 */
export const isContain = (_w: Work) => false;
export const year = (w: Work) => w.period.split(" ")[0] || "";

// 작업 묶음: 메인에는 묶음마다 앞의 3개만, 나머지는 묶음 페이지에서
/** show: 메인에 보일 개수 (기본 SHOW) */
export type Group = { id: string; title: string; period?: string; lead: string; flow?: string; ids: string[]; show?: number };
export const GROUPS: Group[] = [
  {
    id: "shop",
    title: "브랜드 · 홍보 디자인",
    show: 6,
    lead: "상세페이지, 기획전, 배너, 상품 썸네일부터 포스터 · 현수막 · 메뉴판까지 브랜드와 행사에 필요한 디자인을 만듭니다.",
    ids: ["onbat", "auvelle", "mossy", "festival", "event", "cafe", "jazz", "youtube", "pilates", "makgeolli", "winebar", "dental", "academy", "booktalk", "nail", "bakery", "pet", "stay", "apt", "recycle", "greeting", "cardnews"],
  },
  {
    id: "kac",
    title: "KAC UTM",
    period: "2024 — 현재",
    lead: "한국공항공사 드론교통관리(UTM) 사업에서 웹 화면 디자인부터 홍보물, 제안·발표 자료까지 이어서 맡아 왔습니다.",
    flow: "웹 화면: 퍼블리싱으로 시작 → 서브페이지 전체 디자인 → 메인화면 개편",
    ids: ["kac-main", "kac-leaflet", "kuam-gc", "kac-delivery", "kac-dashboard", "kazakhstan"],
  },
  {
    id: "pal",
    title: "PAL Networks",
    period: "2019 — 현재",
    lead: "재직 중인 회사의 홈페이지, 홍보물, 사업 제안·발표 자료를 디자인했습니다.",
    ids: ["pal-home", "utm-final", "print", "ir", "swim"],
  },
  {
    id: "etc",
    title: "그 밖의 작업",
    lead: "다른 발주처의 화면 디자인과 기획 작업입니다.",
    ids: ["haemileum", "uam-booking"],
  },
];
export const SHOW = 3;
const byId = (id: string) => ALL.find((x) => x.work.id === id);
export const groupItems = (g: Group) => g.ids.map(byId).filter((x): x is Item => !!x);
/** 묶음 순서대로 이은 전체 목록 (이전·다음 이동용) */
export const ITEMS: Item[] = GROUPS.flatMap(groupItems);
export const groupOf = (id: string) => GROUPS.find((g) => g.ids.includes(id));
export const groupById = (id: string) => GROUPS.find((g) => g.id === id);
