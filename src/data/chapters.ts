// 포트폴리오 본문 데이터 — 챕터(역량) 4개와 각 챕터의 작업물
// "작성 예정" 표시는 아직 내용을 정하지 않은 자리

export type Work = {
  id: string;
  /** 소속·시스템명 (제목 위 작은 라벨, 목차에서는 "소속 · 제목"으로 표시) */
  client?: string;
  title: string;
  period: string;
  role: string;
  tools: string;
  summary: string;
  problem: string;
  approach: string;
  result: string;
  /** 1: 개요 한 장, 2: 개요 + 상세 이미지 한 장 */
  panels: 1 | 2;
  /** public/works/ 아래 이미지. 없으면 빈 자리 표시 */
  images?: {
    /** 대표 이미지 한 장 */
    main?: string;
    /** 대표 이미지 가로/세로 비율 (기본 16/10) */
    ratio?: number;
    /** 프레임 종류: screen = 브라우저 창, doc = 종이 문서 (기본 screen) */
    frame?: Frame;
    /** 있으면 대표 이미지 대신 전·후 비교 슬라이더 */
    compare?: { before: string; after: string };
    /** 있으면 전후 비교 대신 블록 재배치 애니메이션 (x, y, w, h %) */
    rearrange?: { label: string; from?: [number, number, number, number]; to?: [number, number, number, number]; toLabel?: string }[];
    details?: Detail[];
    /** 상세 배치: "feature-left" = 첫 이미지를 왼쪽 세로로 크게, 나머지는 오른쪽에 세로로 나열 */
    detailLayout?: Layout;
    /** 상세 장이 여러 장일 때: 장마다 제목·배치·이미지 (있으면 details 대신 사용) */
    pages?: DetailPage[];
  };
  /** 실제 사이트 등 바로 가 볼 수 있는 링크 */
  link?: { label: string; url: string };
  /** 개요 장 맨 아래 작은 안내 문구 */
  note?: string;
  /** 개요 장 아래쪽에 작게 붙이는 그 밖의 작업 썸네일 */
  extras?: { src: string; caption: string }[];
  /** 대표 이미지 위 번호 핀 (x·y: 이미지 기준 %) */
  pins?: Pin[];
  /** 같은 사업으로 묶어 보여 줄 때 (v2 스토리 띠) */
  project?: "utm";
  /** true면 목록에서 뺌 (데이터는 남겨 둠) */
  hidden?: boolean;
  /** 웹에서 크게 보여 줄 대표작. pages: 남길 상세 장 번호 (없으면 전부). 대표작이 아니면 챕터 끝 카드로 모임 */
  featured?: { pages?: number[] };
};

export type Pin = { x: number; y: number; text: string };
/** screen = 브라우저 창, doc = 종이 문서, plain = 틀 없이 이미지만 (인쇄물·사진) */
export type Frame = "screen" | "doc" | "plain";
/** fit: contain = 자르지 않고 전체를 보여 줌, width = 가로를 꽉 채우고 위에서부터 (긴 페이지) */
/** col: masonry 배치에서 오른쪽 열에 둘 때 2 */
export type Detail = { src: string; caption: string; frame?: Frame; fit?: "contain" | "width"; widget?: "tokens"; col?: 2 };
/** feature-left: 첫 장 왼쪽 크게 / feature-top: 첫 장 위에 가로로 크게 / row: 한 줄 / gallery: 4×2 / top-wide: 위 여러 장 + 아래 가로 한 장 */
export type Layout = "feature-left" | "feature-top" | "row" | "gallery" | "top-wide" | "masonry" | "pair";
export type DetailPage = { title: string; layout?: Layout; items: Detail[] };

export type Chapter = {
  id: string;
  text: string;
  sub: string;
  token: string; // 테마 색 CSS 변수
  badges: string[];
  desc: string;
  works: Work[];
};

const TBD = "작성 예정";

export const CHAPTERS: Chapter[] = [
  {
    id: "design",
    text: "Design",
    sub: "UI/UX, visual systems, and interaction design",
    token: "--kw-design",
    badges: ["Detail Page", "Banner", "Package", "UI Design"],
    desc: "상품과 브랜드를 시각 언어로 옮기고,\n상세페이지·배너·화면까지 같은 기준으로 만드는 단계.",
    works: [
      {
        id: "onbat",
        client: "개인 작업",
        title: "온밭 꿀고구마 선물세트",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "농산물 선물세트 하나를 상세페이지, 스마트스토어 썸네일, 설 선물 사전예약 배너, 상자 스티커 · 띠지 · 감사 카드까지 한 브랜드로 만들었습니다.",
        problem: "농산물은 사진만으로 차이를 보여 주기 어렵고, 온라인 판매 화면부터 받는 사람이 여는 상자까지 같은 브랜드로 느껴져야 했습니다.",
        approach: "상세페이지는 고르는 이유 → 재배 · 선별 → 맛 → 즐기는 법 → 구성 · 가격 → 포장 → 보관 순서로 풀고, 맛은 막대 그래프로, 보관법은 해도 되는 것과 안 되는 것으로 나눴습니다. 썸네일은 한 장에 한 가지 정보만, 배너는 명절 분위기에 맞춰 붉은 포인트를 더했습니다. 상자에는 원형 스티커와 띠지를, 안에는 손글씨 느낌의 감사 카드를 넣어 받는 순간까지 이어지게 했습니다. 흙색 · 크라프트 톤과 굵은 제목 서체를 모든 결과물에 공통으로 썼습니다.",
        result: "상세페이지 1종 (860px), 상품 썸네일 6장, 배너 4종, 원형 스티커 · 띠지 · 감사 카드",
        note: "가상 브랜드(온밭)로 만든 개인 작업입니다. 가격 · 구성 · 기간 · 배송 조건은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/onbat/main.webp",
          ratio: 1800 / 1200,
          frame: "plain",
          pages: [
            {
              title: "상세페이지",
              items: [{ src: "/works/food/page.webp", caption: "전체 보기 (860px)", frame: "plain", fit: "width" }],
            },
            {
              title: "패키지 · 동봉물",
              layout: "gallery",
              items: [
                { src: "/works/onbat/mkbox.webp", caption: "상자 목업 · 원형 스티커 + 띠지", frame: "plain", fit: "contain" },
                { src: "/works/onbat/mkcard.webp", caption: "감사 카드 목업", frame: "plain", fit: "contain" },
                { src: "/works/onbat/stk.webp", caption: "원형 스티커", frame: "plain", fit: "contain" },
                { src: "/works/onbat/card.webp", caption: "감사 카드", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "스마트스토어 썸네일 6장",
              layout: "gallery",
              items: [
                { src: "/works/onbat/t1.webp", caption: "01 대표 이미지", frame: "plain", fit: "contain" },
                { src: "/works/onbat/t2.webp", caption: "02 맛", frame: "plain", fit: "contain" },
                { src: "/works/onbat/t3.webp", caption: "03 산지 · 수확", frame: "plain", fit: "contain" },
                { src: "/works/onbat/t4.webp", caption: "04 구성 · 가격", frame: "plain", fit: "contain" },
                { src: "/works/onbat/t5.webp", caption: "05 포장 · 배송", frame: "plain", fit: "contain" },
                { src: "/works/onbat/t6.webp", caption: "06 보관 방법", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "설 선물 사전예약 배너",
              layout: "masonry",
              items: [
                { src: "/works/onbat/b1.webp", caption: "PC 메인 1920×720", frame: "plain", fit: "contain" },
                { src: "/works/onbat/b3.webp", caption: "SNS 피드 1080×1080", frame: "plain", fit: "contain" },
                { src: "/works/onbat/b2.webp", caption: "모바일 메인 750×1000", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/onbat/b4.webp", caption: "띠배너 1200×160", frame: "plain", fit: "contain", col: 2 },
              ],
            },
          ],
        },
      },
      {
        id: "mossy",
        client: "개인 작업",
        title: "MOSSY ROOM 니트 런칭",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "Figma, Photoshop, ChatGPT, Firefly",
        summary: "니트 신상품 런칭을 가정해 860px 상세페이지와 PC · 모바일 · SNS · 띠배너 4종을 한 톤으로 만들었습니다.",
        problem: "모델컷을 그냥 나열하면 핏 · 디테일 · 컬러처럼 고객이 궁금한 정보가 묻히고, 크기가 다른 배너도 하나의 캠페인으로 보여야 했습니다.",
        approach: "상세페이지는 메인 → 상품 소개 → 디테일 → 핏 → 컬러 → 코디 → 관리 방법 순서로 나누고 컷마다 역할을 정했습니다. 배너는 같은 모델컷과 세리프 제목, 베이지 · 브라운 톤을 공통으로 두고 크기마다 사진과 글의 비중만 바꿨습니다. 모델컷은 AI 이미지 생성 후 색감과 조명 톤을 보정해 네 가지 컬러를 한 세트로 맞췄습니다.",
        result: "상세페이지 1종 (860px), 웹 배너 4종 (1920×720 · 750×1000 · 1080×1080 · 1200×160)",
        note: "가상 브랜드(MOSSY ROOM)로 만든 개인 작업입니다. 모델컷은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/detail-page/main.webp",
          ratio: 1800 / 1060,
          frame: "plain",
          pages: [
            {
              title: "상세페이지",
              items: [{ src: "/works/detail-page/knit.webp", caption: "전체 보기", frame: "plain", fit: "width" }],
            },
            {
              title: "배너 세트",
              layout: "feature-top",
              items: [
                { src: "/works/print/web-pc.webp", caption: "PC 메인 배너 1920×720", frame: "plain", fit: "contain" },
                { src: "/works/print/web-mo.webp", caption: "모바일 메인 750×1000", frame: "plain", fit: "contain" },
                { src: "/works/print/web-sns.webp", caption: "SNS 피드 1080×1080", frame: "plain", fit: "contain" },
                { src: "/works/print/web-strip.webp", caption: "이벤트 띠배너 1200×160", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "auvelle",
        client: "개인 작업",
        title: "AUVELLE 홀리데이 캠페인",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "가상 향수 브랜드의 홀리데이 캠페인을 기획전 페이지, 팝업 · 배너 6종, 스마트스토어 썸네일 6장까지 한 톤으로 만들었습니다.",
        problem: "하나의 이벤트를 기획전 페이지, 팝업, 배너, 상품 썸네일처럼 크기와 쓰임이 다른 곳에 동시에 알려야 했습니다.",
        approach: "기획전은 메인 비주얼 → 쿠폰 혜택 → 상품 → 향 소개 → 선물 포장 → 유의사항 순서로 정리했습니다. 팝업과 배너는 같은 서체 · 색 · 쿠폰 모양을 두고 크기마다 한 가지 행동만 보이게 했고, 썸네일은 한 장에 한 가지 정보만 담았습니다. 병 디자인부터 다시 잡아 모든 컷의 제품이 같아 보이도록 맞췄습니다.",
        result: "기획전 페이지 PC · 모바일, 팝업 · 배너 6종, 상품 썸네일 6장",
        note: "가상 브랜드(AUVELLE)로 만든 개인 작업입니다. 가격 · 기간 · 혜택은 예시이며, 제품 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/auvelle/main.webp",
          ratio: 1800 / 1200,
          frame: "plain",
          pages: [
            {
              title: "기획전 페이지",
              layout: "pair",
              items: [
                { src: "/works/promo/pc.webp", caption: "PC 1200px", frame: "plain", fit: "width" },
                { src: "/works/promo/mo.webp", caption: "모바일 750px", frame: "plain", fit: "width" },
              ],
            },
            {
              title: "팝업 · 배너 6종",
              layout: "masonry",
              items: [
                { src: "/works/popup/b1.webp", caption: "메인 팝업 500×600", frame: "plain", fit: "contain" },
                { src: "/works/popup/b6.webp", caption: "메신저 채널 이미지 800×400", frame: "plain", fit: "contain" },
                { src: "/works/popup/b4.webp", caption: "카테고리 배너 1200×300", frame: "plain", fit: "contain" },
                { src: "/works/popup/b3.webp", caption: "타임세일 띠배너 1920×80", frame: "plain", fit: "contain" },
                { src: "/works/popup/b2.webp", caption: "리뷰 이벤트 팝업 500×600", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/popup/b5.webp", caption: "SNS 스토리 1080×1920", frame: "plain", fit: "contain", col: 2 },
              ],
            },
            {
              title: "스마트스토어 썸네일 6장",
              layout: "gallery",
              items: [
                { src: "/works/smartstore/t1.webp", caption: "01 대표 이미지", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t2.webp", caption: "02 혜택 안내", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t3.webp", caption: "03 향 소개", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t4.webp", caption: "04 용량 안내", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t5.webp", caption: "05 사용 방법", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t6.webp", caption: "06 배송 · 포장 안내", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "detail-page",
        hidden: true,
        client: "개인 작업",
        title: "쇼핑몰 상세페이지",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "Figma, Photoshop, ChatGPT, Firefly",
        summary: "니트 신상품 하나를 860px 쇼핑몰 상세페이지로, 첫 화면부터 구매 정보까지 한 흐름으로 만들었습니다.",
        problem: "모델컷 17장을 그냥 나열하면 핏·디테일·컬러처럼 고객이 궁금한 정보가 묻혀 버렸습니다.",
        approach: "메인 → 상품 소개 → 디테일 → 핏 → 컬러 → 코디 → 관리 방법 순서로 정보를 나누고, 컷마다 역할을 정해 배치했습니다. 모델컷은 AI 이미지 생성 후 색감과 조명 톤을 보정해 네 가지 컬러를 한 세트로 맞췄습니다.",
        result: "상세페이지 1종 (860px), 컬러 4종 컷 구성",
        note: "가상 브랜드(MOSSY ROOM)로 만든 개인 작업입니다. 모델컷은 AI 이미지 생성 후 보정했습니다.",
        featured: {},
        panels: 2,
        images: {
          main: "/works/detail-page/main.webp",
          ratio: 1800 / 1060,
          frame: "plain",
          pages: [
            {
              title: "상세페이지",
              layout: "row",
              items: [
                { src: "/works/detail-page/knit.webp", caption: "전체 보기", frame: "plain", fit: "width" },
                { src: "/works/detail-page/detail.webp", caption: "디테일", frame: "plain", fit: "width" },
                { src: "/works/detail-page/colors.webp", caption: "컬러", frame: "plain", fit: "width" },
                { src: "/works/detail-page/style.webp", caption: "코디", frame: "plain", fit: "width" },
              ],
            },
          ],
        },
      },
      {
        id: "food",
        hidden: true,
        client: "개인 작업",
        title: "농산물 선물세트 상세페이지",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "꿀고구마 선물세트를 860px 상세페이지로, 재배부터 맛, 구성, 포장, 보관 방법까지 한 흐름으로 만들었습니다.",
        problem: "농산물은 사진만으로 차이를 보여 주기 어려워서, 사는 사람이 궁금해하는 정보를 순서대로 풀어야 했습니다.",
        approach: "메인 → 고르는 이유 → 재배 · 선별 → 맛 → 즐기는 법 → 구성 · 가격 → 포장 → 보관 → 배송 안내 순서로 나누고, 흙색과 크라프트 톤을 기준으로 정리했습니다. 맛은 단맛 · 촉촉함 같은 막대 그래프로, 보관법은 해도 되는 것과 안 되는 것으로 나눠 한눈에 보이게 했습니다.",
        result: "상세페이지 1종 (860px)",
        note: "가상 브랜드(온밭)로 만든 개인 작업입니다. 가격 · 구성 · 배송 조건은 예시이며, 제품 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/food/main.webp",
          ratio: 4 / 3,
          frame: "plain",
          pages: [
            {
              title: "상세페이지",
              items: [{ src: "/works/food/page.webp", caption: "전체 보기 (860px)", frame: "plain", fit: "width" }],
            },
          ],
        },
      },
      {
        id: "web-banner",
        hidden: true,
        client: "개인 작업",
        title: "쇼핑몰 웹 배너 세트",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "니트 신상품 런칭을 가정해 PC 메인, 모바일 메인, SNS 피드, 띠배너 4종을 한 톤으로 만들었습니다.",
        problem: "화면 크기와 비율이 모두 달라도 하나의 캠페인으로 보이게 해야 했습니다.",
        approach: "같은 모델컷과 세리프 제목, 베이지·브라운 톤을 공통으로 두고, 크기마다 사진과 글의 비중만 바꿨습니다.",
        result: "웹 배너 4종 (1920×720 · 750×1000 · 1080×1080 · 1200×160)",
        note: "가상 브랜드(MOSSY ROOM)로 만든 개인 작업입니다. 모델컷은 AI 이미지 생성 후 보정했습니다.",
        featured: {},
        panels: 2,
        images: {
          main: "/works/print/web-pc.webp",
          ratio: 1920 / 720,
          frame: "plain",
          pages: [
            {
              title: "배너 세트",
              layout: "feature-top",
              items: [
                { src: "/works/print/web-pc.webp", caption: "PC 메인 배너 1920×720", frame: "plain", fit: "contain" },
                { src: "/works/print/web-mo.webp", caption: "모바일 메인 750×1000", frame: "plain", fit: "contain" },
                { src: "/works/print/web-sns.webp", caption: "SNS 피드 1080×1080", frame: "plain", fit: "contain" },
                { src: "/works/print/web-strip.webp", caption: "이벤트 띠배너 1200×160", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "promo",
        hidden: true,
        client: "개인 작업",
        title: "홀리데이 기획전 페이지",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "향수 브랜드의 홀리데이 기획전을 PC와 모바일 페이지로, 혜택부터 상품과 선물 포장 안내까지 한 흐름으로 만들었습니다.",
        problem: "기획전 페이지는 들어오자마자 기간과 혜택을 알아야 하고, 바로 상품으로 이어져야 했습니다.",
        approach: "메인 비주얼 → 쿠폰 혜택 → 상품 리스트 → 향 소개 → 선물 포장 안내 → 유의사항 순서로 정리했습니다. 쿠폰은 쿠폰 모양 카드로, 상품은 할인가와 배지가 먼저 보이게 했고, 모바일은 한 줄 구성으로 다시 배치했습니다.",
        result: "기획전 페이지 PC 1종 (1200px) · 모바일 1종 (750px)",
        note: "가상 브랜드(AUVELLE)로 만든 개인 작업입니다. 가격 · 기간 · 혜택은 예시이며, 제품 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/promo/main.webp",
          ratio: 1200 / 675,
          frame: "plain",
          pages: [
            {
              title: "기획전 페이지",
              layout: "pair",
              items: [
                { src: "/works/promo/pc.webp", caption: "PC 1200px", frame: "plain", fit: "width" },
                { src: "/works/promo/mo.webp", caption: "모바일 750px", frame: "plain", fit: "width" },
              ],
            },
          ],
        },
      },
      {
        id: "smartstore",
        hidden: true,
        client: "개인 작업",
        title: "스마트스토어 상품 썸네일",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "향수 한 제품의 스마트스토어 대표·추가 이미지 6장을 1000×1000으로 만들었습니다.",
        problem: "목록에서 작게 보이는 썸네일 몇 장 안에 혜택, 향, 용량, 배송 정보까지 전해야 했습니다.",
        approach: "대표 이미지는 브랜드 표기만 작게 두고 제품을 보여 주고, 추가 이미지는 한 장에 한 가지 정보만 담았습니다. 같은 서체와 색, 브랜드 표기 위치를 맞춰 여섯 장이 한 세트로 보이게 했습니다.",
        result: "상품 썸네일 6장 (1000×1000)",
        note: "가상 브랜드(AUVELLE)로 만든 개인 작업입니다. 가격 · 혜택 · 배송 조건은 예시이며, 제품 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/smartstore/main.webp",
          ratio: 1960 / 1320,
          frame: "plain",
          pages: [
            {
              title: "썸네일 6장",
              layout: "gallery",
              items: [
                { src: "/works/smartstore/t1.webp", caption: "01 대표 이미지", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t2.webp", caption: "02 혜택 안내", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t3.webp", caption: "03 향 소개", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t4.webp", caption: "04 용량 안내", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t5.webp", caption: "05 사용 방법", frame: "plain", fit: "contain" },
                { src: "/works/smartstore/t6.webp", caption: "06 배송 · 포장 안내", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "popup",
        hidden: true,
        client: "개인 작업",
        title: "이벤트 팝업 · 배너 세트",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "홀리데이 캠페인 하나를 팝업, 띠배너, 카테고리 배너, SNS 스토리, 메신저 이미지 6종으로 만들었습니다.",
        problem: "쇼핑몰 운영에서는 같은 이벤트를 크기와 쓰임이 다른 이미지 여러 장으로 동시에 알려야 했습니다.",
        approach: "기획전과 같은 서체·색·쿠폰 모양을 공통으로 두고, 크기마다 한 가지 행동(쿠폰 받기, 리뷰 쓰기, 바로 가기)만 보이게 정리했습니다. 실제로 어디에 뜨는지 보이도록 쇼핑몰 화면과 휴대폰 화면에 얹은 목업도 함께 만들었습니다.",
        result: "팝업 2종, 띠배너, 카테고리 배너, SNS 스토리, 메신저 이미지 (총 6종)",
        note: "가상 브랜드(AUVELLE)로 만든 개인 작업입니다. 혜택과 기간은 예시이며, 제품 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/popup/main.webp",
          ratio: 1800 / 1100,
          frame: "plain",
          pages: [
            {
              title: "6종",
              layout: "masonry",
              items: [
                { src: "/works/popup/b1.webp", caption: "메인 팝업 500×600", frame: "plain", fit: "contain" },
                { src: "/works/popup/b6.webp", caption: "메신저 채널 이미지 800×400", frame: "plain", fit: "contain" },
                { src: "/works/popup/b4.webp", caption: "카테고리 배너 1200×300", frame: "plain", fit: "contain" },
                { src: "/works/popup/b3.webp", caption: "타임세일 띠배너 1920×80", frame: "plain", fit: "contain" },
                { src: "/works/popup/b2.webp", caption: "리뷰 이벤트 팝업 500×600", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/popup/b5.webp", caption: "SNS 스토리 1080×1920", frame: "plain", fit: "contain", col: 2 },
              ],
            },
          ],
        },
      },
      {
        id: "print",
        client: "PAL Networks",
        title: "홍보물 · 배너 디자인",
        period: "",
        role: "디자인",
        tools: "",
        summary: "회사와 발주처의 리플렛, 포스터, 전시 부스, 시즌·이벤트 이미지를 만들었습니다.",
        problem: "전시와 홍보 자리마다 UTM·UAM 사업을 짧은 시간 안에 설명할 인쇄물이 필요했습니다.",
        approach: "사업 소개, 핵심 기능, 실적을 한 장 안에서 나눠 보여 주고, 행사 성격에 맞춰 색과 이미지를 정했습니다.",
        result: "리플렛 1종, 포스터 2종, 전시 부스, 시즌·이벤트 이미지",
        featured: {},
        panels: 2,
        images: {
          main: "/works/print/main.webp",
          ratio: 1800 / 668,
          frame: "plain",
          pages: [
            {
              title: "리플렛 · 포스터",
              layout: "row",
              items: [
                { src: "/works/print/leaflet-pal.webp", caption: "PAL Networks 리플렛", frame: "plain", fit: "contain" },
                { src: "/works/print/poster-utm.webp", caption: "UTM/UATM 관제시스템 포스터", frame: "plain", fit: "contain" },
                { src: "/works/print/poster-kpav.webp", caption: "K-PAV 실증 플랫폼 포스터", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "전시 · 시즌 이미지",
              items: [{ src: "/works/print/collage.webp", caption: "전시 부스 · UTM 멤버십 이벤트 · 새해 인사 · 우주인재양성허브 배너", frame: "plain", fit: "contain" }],
            },
          ],
        },
      },
      {
        id: "pal-home",
        client: "PAL Networks",
        title: "홈페이지 리뉴얼",
        period: "2026 · 2주",
        role: "기획 · 메인 디자인 · 공통 스타일 정의 · 퍼블리싱",
        tools: "Figma, React",
        summary: "회사가 무엇을 하는지 한눈에 보이도록 정체성부터 다시 정의했습니다.",
        problem: "주력 사업이 드론·UTM으로 바뀌었는데, 예전 사이트로는 회사가 무엇을 하는지 알기 어려웠습니다.",
        approach: "사이트 카피 전체를 직접 쓰고, UTM/UATM을 1depth 메뉴로 올렸습니다. 공통 스타일(컬러·타이포·컴포넌트)을 먼저 정해 서브페이지까지 같은 기준으로 확장했습니다.",
        result: "2주 만에 리뉴얼 완료",
        link: { label: "palnet.co.kr", url: "https://palnet.co.kr" },
        featured: {},
        panels: 2,
        images: {
          ratio: 16 / 9,
          compare: { before: "/works/pal-home/compare-before.webp", after: "/works/pal-home/compare-after.webp" },
          pages: [
            {
              title: "주요 화면",
              items: [
                { src: "/works/pal-home/detail-1.webp", caption: "UTM 통합 플랫폼" },
                { src: "/works/pal-home/detail-2.webp", caption: "도심항공교통(UAM)" },
                { src: "/works/pal-home/detail-3.webp", caption: "항공 IT 솔루션" },
                { src: "/works/pal-home/detail-4.webp", caption: "새소식" },
              ],
            },
          ],
        },
      },
      {
        id: "package",
        hidden: true,
        client: "개인 작업",
        title: "향수 패키지 디자인",
        period: "2026",
        role: "디자인 · 전개도 · 목업(AI 이미지 생성 후 보정)",
        tools: "",
        summary: "가상 향수 브랜드의 50mL 단상자를 전개도부터 제품 목업까지 디자인했습니다.",
        problem: "화면용 디자인과 달리, 접었을 때 면마다 어떻게 보이는지까지 생각해야 했습니다.",
        approach: "역방향 턱넣기 구조로 칼선·접는선·도련을 잡고, 정면에는 아치 창 안의 보틀, 옆면에는 향의 흐름, 뒷면에는 사용 방법과 표기사항 자리를 배치했습니다.",
        result: "단상자 전개도 1종, 제품 목업",
        note: "가상 브랜드(AUVELLE) 개인 작업입니다. 표기사항은 예시이며, 목업은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/package/main.webp",
          ratio: 1448 / 1086,
          frame: "plain",
          details: [{ src: "/works/package/dieline.webp", caption: "전개도 · 칼선 / 접는선 / 도련", frame: "plain", fit: "contain" }],
        },
      },
      {
        id: "cardnews",
        client: "개인 작업",
        title: "SNS 카드뉴스",
        period: "2026",
        role: "디자인 (템플릿 활용)",
        tools: "",
        summary: "가상 리빙 브랜드의 집들이 선물 큐레이션 카드뉴스 3장을 만들었습니다.",
        problem: "",
        approach: "표지 → 선물 고르는 기준 → 마무리 순서로 세 장을 나누고, 베이지·브라운 톤과 아치 모양 사진 틀을 맞춰 한 세트로 보이게 했습니다.",
        result: "인스타그램 카드뉴스 3장 (1080×1080)",
        note: "가상 브랜드(온담 리빙)로 만든 개인 작업이며, 템플릿을 사용했습니다.",
        panels: 1,
        images: {
          main: "/works/cardnews/main.webp",
          ratio: 2320 / 800,
          frame: "plain",
          details: [
            { src: "/works/cardnews/c1.webp", caption: "01 표지", frame: "plain", fit: "contain" },
            { src: "/works/cardnews/c2.webp", caption: "02 선물 고르는 기준", frame: "plain", fit: "contain" },
            { src: "/works/cardnews/c3.webp", caption: "03 마무리", frame: "plain", fit: "contain" },
          ],
        },
      },
      {
        id: "festival",
        client: "개인 작업",
        title: "솔내 달빛 야행 축제 홍보물",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "가상의 지역 야간 축제를 A2 포스터, 웹배너 3종, 가로 현수막, 굿즈 스티커까지 하나의 키비주얼로 만들었습니다.",
        problem: "포스터처럼 세로로 긴 것부터 현수막처럼 아주 가로로 긴 것까지, 크기가 전혀 다른 홍보물이 한 축제로 읽혀야 했습니다.",
        approach: "밤하늘 · 등불 일러스트를 키비주얼로 두고, 제목은 전통적인 느낌의 송명체로 통일했습니다. 크기마다 일러스트의 빈 하늘 쪽에 제목을 배치하고, 현수막은 왼쪽을 어둡게 눌러 멀리서도 일시와 장소가 읽히게 했습니다. 일러스트 소품은 하나씩 오려 흰 테두리를 둘러 굿즈 스티커로 만들었습니다.",
        result: "포스터 1종 (A2), 웹배너 3종 (1920×720 · 750×1000 · 1080×1080), 가로 현수막 1종 (5000×900), 스티커 시트 1종",
        note: "가상의 축제(솔내 달빛 야행)로 만든 개인 작업입니다. 축제명 · 주최 · 일정 · 프로그램은 모두 예시이며, 일러스트는 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/festival/main.webp",
          ratio: 1700 / 1180,
          frame: "plain",
          pages: [
            {
              title: "포스터 · 배너",
              layout: "masonry",
              items: [
                { src: "/works/festival/poster.webp", caption: "포스터 A2", frame: "plain", fit: "contain" },
                { src: "/works/festival/stk.webp", caption: "굿즈 스티커 시트", frame: "plain", fit: "contain" },
                { src: "/works/festival/pc.webp", caption: "PC 메인 배너 1920×720", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/festival/mo.webp", caption: "모바일 배너 750×1000", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/festival/sns.webp", caption: "SNS 피드 1080×1080", frame: "plain", fit: "contain", col: 2 },
              ],
            },
            {
              title: "가로 현수막",
              items: [{ src: "/works/festival/ban.webp", caption: "가로 현수막 5000×900", frame: "plain", fit: "contain" }],
            },
          ],
        },
      },
      {
        id: "cafe",
        client: "개인 작업",
        title: "모래정원 카페 메뉴판 · 인스타그램",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "동네 카페의 A4 메뉴판, 겨울 시즌 전단지, 인스타그램 피드 9칸 · 하이라이트 · 스토리까지 한 브랜드 톤으로 만들었습니다.",
        problem: "메뉴판은 메뉴와 가격을 빠르게 찾을 수 있어야 하고, 전단지는 신메뉴 하나가 먼저 보여야 했습니다. 인스타그램은 피드 전체를 한눈에 봤을 때도 같은 가게로 느껴져야 했습니다.",
        approach: "메뉴판은 커피 · 논커피 · 디저트로 나누고 가격을 오른쪽 끝에 맞춰 한 줄로 읽히게 했습니다. 전단지는 사진을 크게 쓰고 메뉴명과 가격, 할인 쿠폰만 남겼습니다. 인스타그램은 사진 게시물 사이에 메뉴 · 영업 안내 같은 글 게시물을 바둑판처럼 섞어 피드가 단조롭지 않게 했고, 하이라이트 아이콘과 스토리 템플릿까지 같은 색으로 맞췄습니다. 둥근 제목 서체와 손글씨 포인트로 편안한 동네 카페 분위기를 냈습니다.",
        result: "메뉴판 1종 (A4), 시즌 전단지 1종 (A4), 인스타그램 게시물 9개 · 하이라이트 커버 5종 · 스토리 1종",
        note: "가상 브랜드(모래정원)로 만든 개인 작업입니다. 메뉴 · 가격 · 할인 조건은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 2,
        images: {
          main: "/works/cafe/main.webp",
          ratio: 1800 / 1200,
          frame: "plain",
          pages: [
            {
              title: "메뉴판 · 전단지",
              items: [
                { src: "/works/cafe/menu.webp", caption: "메뉴판 A4", frame: "plain", fit: "contain" },
                { src: "/works/cafe/flyer.webp", caption: "시즌 메뉴 전단지 A4", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "인스타그램",
              layout: "masonry",
              items: [
                { src: "/works/cafe/prof.webp", caption: "프로필 · 피드 9칸 · 하이라이트", frame: "plain", fit: "contain" },
                { src: "/works/cafe/ig2.webp", caption: "글 게시물 · 겨울 메뉴", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/cafe/ig6.webp", caption: "글 게시물 · 영업 안내", frame: "plain", fit: "contain", col: 2 },
                { src: "/works/cafe/story.webp", caption: "스토리 템플릿 1080×1920", frame: "plain", fit: "contain", col: 2 },
              ],
            },
          ],
        },
      },
      {
        id: "booktalk",
        client: "개인 작업",
        title: "독립서점 북토크 포스터",
        period: "2026",
        role: "디자인",
        tools: "",
        summary: "가상의 동네 서점에서 여는 작가 북토크를 사진 없이 글자와 선만으로 포스터와 SNS 이미지로 만들었습니다.",
        problem: "사진이나 일러스트 없이, 책의 분위기와 행사 정보를 글자만으로 전해야 했습니다.",
        approach: "책 제목을 세로쓰기 명조로 크게 세워 첫눈에 들어오게 하고, 책 속 문장 · 진행 순서 · 일시 정보를 얇은 선으로 나눈 칸에 정리했습니다. 붉은 원 하나만 포인트로 써서 선착순 정보를 강조했습니다.",
        result: "포스터 1종 (A2), SNS 이미지 1종 (1080×1080)",
        note: "가상의 서점(책방 오후세시)과 책 · 작가로 만든 개인 작업입니다. 일정 · 가격은 예시입니다.",
        panels: 1,
        images: {
          main: "/works/booktalk/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "포스터 · SNS",
              items: [
                { src: "/works/booktalk/poster.webp", caption: "포스터 A2", frame: "plain", fit: "contain" },
                { src: "/works/booktalk/sns.webp", caption: "SNS 1080×1080", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "jazz",
        client: "개인 작업",
        title: "재즈 트리오 공연 포스터 · 티켓",
        period: "2026",
        role: "디자인",
        tools: "",
        summary: "가상의 재즈 공연을 레코드판 그래픽과 굵은 한글 타이포로 포스터와 입장 티켓까지 만들었습니다.",
        problem: "공연 포스터는 멀리서도 눈에 띄면서, 재즈 공연이라는 분위기가 한눈에 전해져야 했습니다.",
        approach: "파랑과 주황 두 가지 색만 쓰고, 레코드판과 음량 막대를 단순한 도형으로 그려 리듬감을 냈습니다. 공연명은 아주 굵은 고딕을 세로로 쌓아 포스터의 중심으로 두고, 티켓도 같은 색과 서체로 맞췄습니다.",
        result: "포스터 1종 (A2), 입장 티켓 1종",
        note: "가상의 공연(미드나잇 블루)으로 만든 개인 작업입니다. 일정 · 장소 · 가격은 예시입니다.",
        panels: 1,
        images: {
          main: "/works/jazz/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "포스터 · 티켓",
              items: [
                { src: "/works/jazz/poster.webp", caption: "포스터 A2", frame: "plain", fit: "contain" },
                { src: "/works/jazz/ticket.webp", caption: "입장 티켓", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "recycle",
        client: "개인 작업",
        title: "분리배출 캠페인 카드뉴스",
        period: "2026",
        role: "디자인 · 일러스트",
        tools: "",
        summary: "가상 지자체의 분리배출 안내를 직접 그린 일러스트와 함께 카드뉴스 6장으로 만들었습니다.",
        problem: "누구나 알 것 같지만 헷갈리는 분리배출 방법을, 글을 많이 읽지 않아도 이해되게 전해야 했습니다.",
        approach: "표지 → 비우고 헹구기 → 라벨 떼고 누르기 → 종류별로 모으기 → 헷갈리는 것 O/X → 배출 요일 순서로 한 장에 한 가지만 담았습니다. 페트병 · 캔 · 종이 · 유리 · 비닐 · 스티로폼을 같은 스타일의 일러스트로 직접 그려 글보다 그림이 먼저 보이게 했고, 짙은 초록과 노랑으로 공공 캠페인다운 신뢰감과 친근함을 함께 냈습니다.",
        result: "카드뉴스 6장 (1080×1080), 품목 일러스트 6종",
        note: "가상의 지자체(해온시)로 만든 개인 작업입니다. 안내 내용은 일반적인 분리배출 방법을 예시로 정리했습니다.",
        panels: 1,
        images: {
          main: "/works/recycle/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "카드뉴스 6장",
              layout: "gallery",
              items: [
                { src: "/works/recycle/c1.webp", caption: "01 표지", frame: "plain", fit: "contain" },
                { src: "/works/recycle/c2.webp", caption: "02 비우고 헹구기", frame: "plain", fit: "contain" },
                { src: "/works/recycle/c3.webp", caption: "03 라벨 떼고 누르기", frame: "plain", fit: "contain" },
                { src: "/works/recycle/c4.webp", caption: "04 종류별로 모으기", frame: "plain", fit: "contain" },
                { src: "/works/recycle/c5.webp", caption: "05 헷갈리는 것", frame: "plain", fit: "contain" },
                { src: "/works/recycle/c6.webp", caption: "06 배출 요일", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },

      },
      {
        id: "greeting",
        client: "개인 작업",
        title: "건축사무소 연하장 · 명함",
        period: "2026",
        role: "디자인",
        tools: "",
        summary: "가상의 건축사무소 연하장과 명함을 건물 선화와 금박 포인트를 쓴 미니멀한 스타일로 만들었습니다.",
        problem: "건축사무소답게 단정하고 차분한 인상을 주면서도, 새해 인사의 따뜻함이 느껴져야 했습니다.",
        approach: "연하장 앞면에는 얇은 선으로 그린 건물 입면을, 안쪽에는 인사말과 2027년 1월 달력을 넣어 받은 뒤에도 책상에 둘 수 있게 했습니다. 명함 앞면은 검은 바탕에 금박 로고, 뒷면은 같은 건물 선화로 맞췄고, 가는 명조와 넉넉한 여백으로 단정한 인상을 냈습니다.",
        result: "연하장 1종 (앞 · 안쪽), 명함 1종 (앞 · 뒤)",
        note: "가상의 회사(새벽빛 건축사사무소)로 만든 개인 작업입니다. 이름 · 연락처는 예시입니다.",
        panels: 1,
        images: {
          main: "/works/greeting/main.webp",
          ratio: 1800 / 1350,
          frame: "plain",
          pages: [
            {
              title: "연하장 · 명함",
              items: [
                { src: "/works/greeting/card.webp", caption: "연하장 앞면 · 안쪽 (달력)", frame: "plain", fit: "contain" },
                { src: "/works/greeting/bizcard.webp", caption: "명함 앞면 (금박) · 뒷면", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "dental",
        client: "개인 작업",
        title: "치과 개원 3단 리플렛",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "새로 문을 여는 동네 치과의 3단 접지 리플렛을 바깥면과 안쪽면으로 만들었습니다.",
        problem: "처음 오는 환자가 진료 시간, 위치, 진료 과목, 진료 순서를 리플렛 한 장에서 모두 찾을 수 있어야 했습니다.",
        approach: "접었을 때 보이는 표지에는 진료실 사진과 한 줄 메시지를, 뒷면에는 진료 시간과 약도를 두었습니다. 펼치면 진료 과목 → 원장 인사 → 진료 순서로 읽히게 나누고, 하늘색과 남색 두 가지 색, 직접 그린 선 아이콘, 큰 글씨로 처음 오는 환자도 한 번에 찾을 수 있게 했습니다.",
        result: "3단 리플렛 1종 (A4, 바깥면 · 안쪽면)",
        note: "가상의 병원(맑은숲치과)으로 만든 개인 작업입니다. 의료진 · 연락처 · 시간은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/dental/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "리플렛",
              items: [
                { src: "/works/dental/outside.webp", caption: "바깥면 (안날개 · 뒷면 · 표지)", frame: "plain", fit: "contain" },
                { src: "/works/dental/inside.webp", caption: "안쪽면", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "academy",
        client: "개인 작업",
        title: "수학학원 모집 전단 · 현수막 · SNS",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "겨울방학 특강을 알리는 수학학원 A4 전단, 가로 현수막, 인스타그램 게시물을 남색 · 노랑 원색과 굵은 서체로 만들었습니다.",
        problem: "학원 전단은 길에서 받아 잠깐 보고 버려지기 쉬워서, 한눈에 무슨 학원인지와 연락처가 남아야 했습니다.",
        approach: "위쪽 남색 영역에 굵은 제목과 노트 사진으로 시선을 잡고, 아래쪽에는 학년별 프로그램 세 개, 학원 장점, 수업 기간을 순서대로 정리했습니다. 맨 아래 노란 띠에 전화번호와 체험 수업 쿠폰을 크게 넣어 버려지기 전에 연락처가 남게 했고, 현수막과 SNS는 같은 제목 · 색 · 사진으로 맞췄습니다.",
        result: "전단 1종 (A4), 가로 현수막 1종, 인스타그램 게시물 1종 (1080×1350)",
        note: "가상의 학원(오름수학학원)으로 만든 개인 작업입니다. 연락처 · 혜택은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/academy/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "전단 · SNS",
              items: [
                { src: "/works/academy/flyer.webp", caption: "전단 A4", frame: "plain", fit: "contain" },
                { src: "/works/academy/sns.webp", caption: "인스타그램 1080×1350", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "현수막",
              items: [{ src: "/works/academy/banner.webp", caption: "가로 현수막", frame: "plain", fit: "contain" }],
            },
          ],
        },

      },
      {
        id: "winebar",
        client: "개인 작업",
        title: "와인바 메뉴판 · 테이블 카드",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "어두운 분위기의 와인바 메뉴판과 테이블 위에 세워 두는 추천 카드를 만들었습니다.",
        problem: "어두운 조명 아래에서도 메뉴와 가격이 잘 읽히면서, 가게의 고급스러운 분위기를 살려야 했습니다.",
        approach: "검정 바탕에 금색 포인트를 두고, 한글은 가는 세리프, 영문은 고전적인 이탤릭 세리프로 맞춰 고급스러운 분위기를 냈습니다. 와인마다 맛 설명을 영문 한 줄로 붙여 메뉴판이 잡지처럼 읽히게 했고, 테이블 카드는 사진을 크게 쓰고 오늘의 추천 세트만 담았습니다.",
        result: "메뉴판 1종 (A4), 테이블 카드 1종",
        note: "가상의 가게(녹턴)로 만든 개인 작업입니다. 메뉴 · 가격은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/winebar/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "메뉴판 · 카드",
              items: [
                { src: "/works/winebar/menu.webp", caption: "메뉴판 A4", frame: "plain", fit: "contain" },
                { src: "/works/winebar/card.webp", caption: "테이블 카드", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "nail",
        client: "개인 작업",
        title: "네일숍 가격표 · SNS 이벤트",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "작은 네일숍의 매장용 가격표와 신상 컬러 SNS 이미지를 여백이 넓은 에디토리얼 스타일로 만들었습니다.",
        problem: "가격 항목이 많아도 복잡해 보이지 않고, 동네 네일숍보다 한 단계 고급스러운 인상을 줘야 했습니다.",
        approach: "연한 핑크 한 가지 색과 이탤릭 세리프 영문, 가는 한글 서체만 써서 잡지 화보처럼 정리했습니다. 사진은 크게, 가격표는 선 하나로만 나눠 여백을 살렸고, SNS 이미지도 같은 서체와 여백 규칙으로 맞췄습니다.",
        result: "가격표 1종 (A4), SNS 이미지 1종 (1080×1350)",
        note: "가상의 가게(몽글네일)로 만든 개인 작업입니다. 가격 · 이벤트는 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/nail/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "가격표 · SNS",
              items: [
                { src: "/works/nail/price.webp", caption: "가격표 A4", frame: "plain", fit: "contain" },
                { src: "/works/nail/sns.webp", caption: "SNS 1080×1350", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "bakery",
        client: "개인 작업",
        title: "베이커리 스티커 · 쇼핑백",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "동네 빵집의 포장용 원형 스티커 5종과 쇼핑백 로고를 레트로 스타일로 만들었습니다.",
        problem: "포장지에 붙이는 작은 스티커에서도 가게 이름과 분위기가 바로 느껴져야 했습니다.",
        approach: "크루아상 모양을 단순한 도형으로 그려 로고로 쓰고, 갈색 · 노랑 · 크림 · 초록 네 가지 색으로 스티커를 나눴습니다. 한글은 굵고 둥근 레트로 서체, 영문은 손글씨 느낌의 스크립트 서체를 섞어 오래된 동네 빵집 분위기를 냈습니다.",
        result: "원형 스티커 5종, 쇼핑백 로고",
        note: "가상의 가게(밀빛)로 만든 개인 작업입니다. 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/bakery/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "스티커 · 쇼핑백",
              items: [
                { src: "/works/bakery/main.webp", caption: "스티커 5종 · 쇼핑백", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "makgeolli",
        client: "개인 작업",
        title: "온담 생막걸리 라벨",
        period: "2026",
        role: "기획 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "지역 양조장의 생막걸리 라벨을 매화와 한옥, 붓글씨로 전통적인 분위기에 맞춰 만들고 병에 붙인 모습까지 보여 주었습니다.",
        problem: "전통주답게 보이면서도 낡아 보이지 않게, 젊은 사람도 집어 들고 싶은 라벨이어야 했습니다.",
        approach: "붓글씨 제품명과 붉은 낙관, 매화 가지, 한옥 지붕과 먼 산을 한 장에 담아 전통주다운 분위기를 잡았습니다. 라벨을 단독으로 보여 주는 이미지와 실제 병에 붙인 연출 사진을 같은 톤으로 맞췄습니다.",
        result: "라벨 1종, 병 연출 이미지",
        note: "가상 브랜드(온담)로 만든 개인 작업입니다. 라벨과 병 이미지는 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/makgeolli/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "라벨 · 목업",
              items: [
                { src: "/works/makgeolli/label.webp", caption: "라벨", frame: "plain", fit: "contain" },
                { src: "/works/makgeolli/bottle.webp", caption: "병 연출 이미지", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "pilates",
        client: "개인 작업",
        title: "필라테스 오픈 포스터 · 스토리",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "새로 여는 필라테스 스튜디오의 오픈 포스터와 SNS 스토리를 굵은 영문 타이포와 아치형 사진으로 만들었습니다.",
        problem: "운동 시설 홍보물은 비슷한 사진이 많아서, 멀리서도 눈에 띄는 강한 인상이 필요했습니다.",
        approach: "오프화이트 바탕에 검정과 주홍 두 가지 색만 쓰고, 사진은 아치 모양 틀에 넣어 스튜디오의 부드러운 분위기를 냈습니다. 굵은 영문 제목과 이탤릭 세리프를 섞어 리듬을 주고, 오픈 혜택 세 가지는 얇은 선으로 나눈 칸에 정리했습니다. 스토리는 같은 색을 반대로 써서 한 캠페인으로 보이게 했습니다.",
        result: "포스터 1종 (A2), SNS 스토리 1종 (1080×1920)",
        note: "가상의 스튜디오(코어앤플로)로 만든 개인 작업입니다. 일정 · 혜택은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/pilates/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "포스터 · 스토리",
              items: [
                { src: "/works/pilates/poster.webp", caption: "포스터 A2", frame: "plain", fit: "contain" },
                { src: "/works/pilates/story.webp", caption: "스토리 1080×1920", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "pet",
        client: "개인 작업",
        title: "반려동물 간식 상세페이지",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "수제 강아지 간식을 860px 상세페이지로, 원료 · 제조 과정 · 급여량까지 보호자가 궁금한 순서대로 만들었습니다.",
        problem: "보호자가 가장 궁금해하는 원료와 안전성을, 귀여움보다 믿음이 먼저 가도록 전해야 했습니다.",
        approach: "머스터드 색면과 큰 강아지 사진으로 시작해 패키지 → 원료 세 가지와 비율 → 넣지 않은 것 → 만드는 과정 → 크기 → 체중별 급여량 → 상품 정보 순서로 이어지게 했습니다. 원료 · 과정 · 급여량은 직접 그린 아이콘과 막대로 보여 주고, 제목은 단정한 세리프 서체로 잡아 귀여움보다 믿음이 먼저 가게 했습니다.",
        result: "상세페이지 1종 (860px), 패키지 디자인 1종",
        note: "가상의 브랜드(BARK & BITE)로 만든 개인 작업입니다. 원재료 · 비율 · 급여량은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/pet/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "상세페이지",
              items: [
                { src: "/works/pet/page.webp", caption: "전체 보기 (860px)", frame: "plain", fit: "width" },
              ],
            },
          ],
        },
      },
      {
        id: "stay",
        client: "개인 작업",
        title: "펜션 여름 프로모션 배너 · 카드뉴스",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "숲속 독채 펜션의 여름 얼리버드 웹배너와 인스타그램 카드뉴스 5장을 숲과 노을 톤으로 만들었습니다.",
        problem: "성수기 전에 예약을 받아야 해서, 펜션의 매력과 할인 혜택을 짧게 전해야 했습니다.",
        approach: "배너는 사진을 크게 쓰고 왼쪽을 짙은 숲색으로 덮어 제목과 할인 정보를 올렸습니다. 카드뉴스는 표지 → 공간 → 저녁 바비큐 → 요금 → 예약 방법 순서로 나눠 마지막까지 넘겨 보면 예약까지 이어지게 했고, 바탕체 제목과 이탤릭 영문으로 휴양지 분위기를 냈습니다.",
        result: "웹배너 1종 (1920×720), 카드뉴스 5장 (1080×1350)",
        note: "가상의 숙소(쉼표스테이)로 만든 개인 작업입니다. 가격 · 혜택은 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/stay/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "웹배너",
              items: [{ src: "/works/stay/banner.webp", caption: "PC 메인 배너 1920×720", frame: "plain", fit: "contain" }],
            },
            {
              title: "카드뉴스 5장",
              layout: "gallery",
              items: [
                { src: "/works/stay/c1.webp", caption: "01 표지", frame: "plain", fit: "contain" },
                { src: "/works/stay/c2.webp", caption: "02 공간", frame: "plain", fit: "contain" },
                { src: "/works/stay/c3.webp", caption: "03 저녁", frame: "plain", fit: "contain" },
                { src: "/works/stay/c4.webp", caption: "04 요금", frame: "plain", fit: "contain" },
                { src: "/works/stay/c5.webp", caption: "05 예약 방법", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },

      },
      {
        id: "apt",
        client: "개인 작업",
        title: "아파트 분양 신문 광고",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "가상의 아파트 분양 신문 광고를 고급스러운 어두운 톤으로 만들었습니다.",
        problem: "신문 지면에서 다른 광고 사이에 묻히지 않으면서, 고급 주거단지라는 인상을 줘야 했습니다.",
        approach: "어두운 남색 바탕과 금색 포인트로 무게감을 주고, 큰 명조 제목 아래 단지 정보를 짧게 두었습니다. 아래 띠에는 위치 · 규모 · 견본주택 · 문의를 칸으로 나눠 필요한 정보만 찾기 쉽게 했습니다.",
        result: "신문 광고 1종 (5단 통)",
        note: "가상의 단지(더 레지던스 해온)로 만든 개인 작업입니다. 단지 정보 · 연락처는 예시이며, 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/apt/cover.webp",
          ratio: 1200 / 900,
          frame: "plain",
          pages: [
            {
              title: "신문 광고",
              items: [
                { src: "/works/apt/ad.webp", caption: "5단 통 광고", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "youtube",
        hidden: true,
        client: "개인 작업",
        title: "유튜브 썸네일 · 채널아트",
        period: "2026",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "",
        summary: "농장 브이로그 채널을 가정해 영상 썸네일 6장과 채널 배너를 만들었습니다.",
        problem: "썸네일은 작은 화면에서 1초 안에 내용이 읽혀야 하고, 영상이 쌓여도 같은 채널로 보여야 했습니다.",
        approach: "굵은 제목 서체에 검은 외곽선과 노랑 · 주황 강조색을 공통으로 쓰고, 영상마다 핵심 단어 하나만 크게 키웠습니다. 사진 위 글자가 묻히지 않도록 어두운 그라데이션을 깔고, 오른쪽 아래에는 채널 로고를 같은 자리에 두었습니다. 채널 배너는 모든 기기에서 잘리지 않는 안전 영역 안에 채널명과 업로드 요일을 넣었습니다.",
        result: "썸네일 6장 (1280×720), 채널 배너 1종 (2560×1440)",
        note: "가상 채널(온밭 농장 일기)로 만든 개인 작업입니다. 사진은 AI 이미지 생성 후 보정했습니다.",
        panels: 1,
        images: {
          main: "/works/youtube/main.webp",
          ratio: 2040 / 870,
          frame: "plain",
          pages: [
            {
              title: "썸네일 6장",
              layout: "gallery",
              items: [
                { src: "/works/youtube/t1.webp", caption: "EP.12 수확 브이로그", frame: "plain", fit: "contain" },
                { src: "/works/youtube/t2.webp", caption: "당도 측정", frame: "plain", fit: "contain" },
                { src: "/works/youtube/t3.webp", caption: "맛탕 레시피", frame: "plain", fit: "contain" },
                { src: "/works/youtube/t4.webp", caption: "블라인드 테스트", frame: "plain", fit: "contain" },
                { src: "/works/youtube/t5.webp", caption: "포장 브이로그", frame: "plain", fit: "contain" },
                { src: "/works/youtube/t6.webp", caption: "선물용 vs 가정용", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "채널 배너",
              items: [{ src: "/works/youtube/art.webp", caption: "채널 배너 2560×1440", frame: "plain", fit: "contain" }],
            },
          ],
        },
      },
      {
        id: "onbat-pkg",
        hidden: true,
        client: "개인 작업",
        title: "농산물 선물상자 패키지",
        period: "2026",
        role: "디자인 · 전개도",
        tools: "",
        summary: "꿀고구마 선물상자를 전개도부터 면별 디자인, 실제 상자 목업까지 만들었습니다.",
        problem: "크라프트 골판지 상자는 인쇄 색이 탁하게 나오기 쉬워서, 적은 색으로도 선물다운 인상을 줘야 했습니다.",
        approach: "진갈색 1도에 주황 별색 하나만 쓰는 2도 인쇄를 가정하고, 종이 색을 그대로 바탕으로 살렸습니다. 뚜껑에는 원형 로고와 고구마 패턴을, 앞면에는 상품명과 중량 · 원산지를, 옆면에는 상품 정보와 바코드를 나눠 배치했습니다. 전개도에는 칼선 · 접는 선 · 도련을 구분해 표시했습니다.",
        result: "전개도 1종 (W300 × D210 × H96 mm), 상자 목업",
        note: "가상 브랜드(온밭)로 만든 개인 작업입니다. 목업 사진은 AI 이미지 생성 후 디자인을 합성했습니다.",
        panels: 1,
        images: {
          main: "/works/onbat-pkg/main.webp",
          ratio: 1800 / 1200,
          frame: "plain",
          pages: [
            {
              title: "전개도 · 목업",
              layout: "masonry",
              items: [
                { src: "/works/onbat-pkg/dieline.webp", caption: "전개도 (칼선 · 접는 선 · 도련)", frame: "plain", fit: "contain" },
                { src: "/works/onbat-pkg/mockup.webp", caption: "상자 목업", frame: "plain", fit: "contain", col: 2 },
              ],
            },
          ],
        },
      },
      {
        id: "event",
        client: "개인 작업",
        title: "축제 이벤트 랜딩 페이지",
        period: "2026",
        role: "디자인 · 퍼블리싱",
        tools: "HTML · CSS · JavaScript, AI 코딩 도구 활용",
        summary: "솔내 달빛 야행 축제의 반응형 랜딩 페이지를 디자인하고, 실제로 동작하는 웹페이지로 만들었습니다.",
        problem: "축제 홍보물을 본 사람이 들어와서 일정 확인부터 사전 신청까지 한 페이지 안에서 끝낼 수 있어야 했고, 대부분 휴대폰으로 들어오는 상황이었습니다.",
        approach: "홍보물과 같은 키비주얼 · 서체 · 색을 이어 쓰고, 첫 화면에 일시 · 장소와 개막까지 남은 시간을 두었습니다. 프로그램은 분류 탭으로 걸러 볼 수 있게, 신청 폼은 휴대폰 번호 자동 하이픈과 입력 확인을 넣었습니다. 모바일에서는 메뉴를 접고 카드를 한 줄로 바꿔 엄지로 쓰기 편하게 했습니다. 구조와 화면 설계는 직접 하고, 구현은 AI 코딩 도구로 빠르게 진행했습니다.",
        result: "반응형 랜딩 페이지 1종 (PC · 모바일)",
        note: "가상의 축제로 만든 개인 작업입니다. 신청 폼은 실제로 전송되지 않으며, 일정 · 장소는 예시입니다.",
        link: { label: "페이지 바로 보기", url: "/event/index.html" },
        panels: 1,
        images: {
          main: "/works/event/main.webp",
          ratio: 1800 / 1200,
          frame: "plain",
          pages: [
            {
              title: "PC · 모바일",
              layout: "pair",
              items: [
                { src: "/works/event/pc.webp", caption: "PC 1440px", frame: "plain", fit: "width" },
                { src: "/works/event/mo.webp", caption: "모바일 390px", frame: "plain", fit: "width" },
              ],
            },
          ],
        },
      },
      {
        id: "freelance",
        hidden: true,
        client: "외주",
        title: "프리랜서 작업",
        period: "",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "Photoshop, Illustrator, Figma, ChatGPT, Firefly, Freepik",
        summary: "쇼핑몰 상품 이미지부터 로고, 이벤트 포스터, 현수막까지 외주 디자인을 맡았습니다.",
        problem: "의뢰마다 온라인용·인쇄용으로 쓰임이 달랐습니다.",
        approach: "니트 상품 모델컷은 AI 이미지 생성 후 색감·조명 톤을 보정해 색상 네 가지를 한 세트로 맞췄고, 로고·포스터·현수막은 의뢰처 업종에 맞춰 디자인했습니다.",
        result: "AI 상품컷 17장, 로고 2종, 이벤트 포스터, 현수막",
        panels: 1,
        images: {
          main: "/works/freelance/main.webp",
          ratio: 1,
          frame: "plain",
        },
        extras: [
          { src: "/works/freelance/logo-biz.webp", caption: "로고 · 비즈제작소" },
          { src: "/works/freelance/logo-jdeco.webp", caption: "로고 · JDECO" },
          { src: "/works/freelance/spoany-1.webp", caption: "헬스장 이벤트" },
          { src: "/works/freelance/spoany-2.webp", caption: "헬스장 이벤트" },
          { src: "/works/freelance/banner.webp", caption: "현수막" },
        ],
      },
      {
        id: "haemileum",
        client: "해밀이음",
        title: "읽기 학습 플랫폼",
        period: "",
        role: "UI 디자인",
        tools: "Figma (Variables · Prototype)",
        summary: "초등학생이 글 한 편을 단계별로 읽어 나가는 학습 화면을 디자인하고, 디자인 토큰으로 스타일을 관리했습니다.",
        problem: "학년마다 난이도가 다른 읽기 학습을 하나의 흐름 안에서 보여 줘야 했습니다.",
        approach: "학습을 범위 선택 → 한 문장씩 다이어트 → 주요 낱말 → 전체 글·퀴즈 → 완료 리포트 5단계 탭으로 나누고, 캐릭터와 배경으로 단계마다 같은 분위기를 이어 갔습니다. 색·글자·간격·라운드 값은 Figma Variables로 global → semantic(라이트/다크) 토큰으로 정리해 JSON으로 내보냈습니다.",
        result: "학습 화면 5단계, 서비스 화면, 디자인 토큰(JSON), 컴포넌트 가이드, 프로토타입 플로우",
        panels: 2,
        images: {
          main: "/works/haemileum/main.webp",
          ratio: 1600 / 759,
          pages: [
            {
              title: "학습 흐름",
              items: [
                { src: "/works/haemileum/flow-1.webp", caption: "한 문장씩 다이어트" },
                { src: "/works/haemileum/flow-2.webp", caption: "주요 낱말" },
                { src: "/works/haemileum/flow-3.webp", caption: "전체 글 읽기 · 퀴즈 (5·6학년)" },
                { src: "/works/haemileum/flow-4.webp", caption: "완료 리포트" },
              ],
            },
            {
              title: "서비스 화면",
              items: [{ src: "/works/haemileum/service-collage.webp", caption: "메인 · 글 목록 · 회원가입 유형 선택 · 학부모 회원가입", frame: "plain", fit: "contain" }],
            },
            {
              title: "디자인 시스템",
              layout: "feature-top",
              items: [
                { src: "/works/haemileum/system-tokens.webp", caption: "토큰 바꿔 보기 · Figma Variables → JSON 실제 값", frame: "plain", fit: "contain", widget: "tokens" },
                { src: "/works/haemileum/system-variables.webp", caption: "Figma Variables · semantic.light" },
                { src: "/works/haemileum/system-components.webp", caption: "컴포넌트 가이드 · 입력 상태 · 모달 크기" },
                { src: "/works/haemileum/system-flow.webp", caption: "프로토타입 플로우" },
              ],
            },
          ],
        },
      },
      {
        id: "kac-dashboard",
        project: "utm",
        client: "KAC UTM",
        title: "관리자 대시보드 리디자인",
        period: "",
        role: "UI 디자인 · HTML 시안",
        tools: "HTML/CSS",
        summary: "같은 크기로 나열돼 있던 현황 정보를 지금 처리할 일과 지도 중심으로 다시 배치했습니다.",
        problem: "신청 현황, 통계, 지도, 공지가 모두 비슷한 카드로 나열돼 있어 관리자가 무엇부터 봐야 할지 알기 어려웠습니다.",
        approach: "지금 확인해야 할 건수를 맨 위에 크게 두고, 비행 현황 통계와 공역 지도, 공지·문의를 영역별로 묶었습니다.",
        result: "관리자 대시보드 리디자인 시안 (HTML)",
        panels: 1,
        images: {
          ratio: 16 / 9,
          compare: { before: "/works/kac-dashboard/compare-before.webp", after: "/works/kac-dashboard/compare-after.webp" },
        },
      },
      {
        id: "kac-leaflet",
        project: "utm",
        client: "KAC UTM",
        title: "KAC UTM 영문 리플렛",
        period: "",
        role: "디자인",
        tools: "",
        summary: "한국공항공사 UTM 통합 플랫폼을 소개하는 영문 3단 리플렛을 디자인했습니다.",
        problem: "",
        approach: "바깥면에는 표지와 주요 서비스, 문의처를, 안쪽에는 시스템 소개와 통합 플랫폼 화면, 운영 기능, 모니터링 기능을 나눠 배치했습니다.",
        result: "영문 3단 리플렛 1종",
        panels: 1,
        images: {
          main: "/works/print/leaflet-kac.webp",
          ratio: 900 / 1278,
          frame: "plain",
        },
      },
    ],
  },
  {
    id: "proposal",
    text: "Proposal",
    sub: "Proposals, IR decks, and documents that persuade",
    token: "--kw-proposal",
    badges: ["Proposal", "IR Deck", "Infographic", "Editorial"],
    desc: "대상에 맞춰 메시지를 정리하고,\n복잡한 내용을 한 장의 그림으로 설득하는 단계.",
    works: [
      {
        id: "utm-final",
        client: "PAL Networks",
        title: "국가 UTM 전담운영사업자 최종발표",
        period: "2026 · 25p",
        role: "발표자료 전체 디자인",
        tools: "PowerPoint",
        summary: "드론교통관리(UTM) 전담운영사업자 선정 기준 연구의 최종발표 자료 25장을 디자인했습니다.",
        problem: "운영 구조, 평가 기준, 지정 절차처럼 글이 많은 연구 내용을 발표 시간 안에 이해시켜야 했습니다.",
        approach: "장마다 핵심 구조를 다이어그램·아이콘·카드로 바꾸고, 밝은 바탕에 남색 포인트와 아이소메트릭 일러스트로 전체 톤을 맞췄습니다.",
        result: "최종발표 자료 25장 (16:9)",
        note: "제안·발표 자료라 외부 공유가 어려워 본문 텍스트는 블러 처리했습니다.",
        featured: {},
        panels: 2,
        images: {
          main: "/works/utm-final/s01.webp",
          ratio: 16 / 9,
          frame: "doc",
          pages: [
            {
              title: "표지 · 구성",
              items: [
                { src: "/works/utm-final/s02.webp", caption: "자격요건 및 선정기준 한눈에 보기", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s03.webp", caption: "목차", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s04.webp", caption: "장 표지", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "핵심 장면",
              items: [
                { src: "/works/utm-final/s06.webp", caption: "글로벌 벤치마킹", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s08.webp", caption: "전담운영체계 3대 안 비교", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s13.webp", caption: "평가 배점 체계", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s15.webp", caption: "지정 절차 및 사후 관리", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s19.webp", caption: "비행계획 처리 절차", frame: "plain", fit: "contain" },
                { src: "/works/utm-final/s20.webp", caption: "보안 표준 가이드라인", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "swim",
        client: "PAL Networks",
        title: "SWIM 연계 ADS-B 게이트웨이 기술개발 발표자료",
        period: "2026 · 23p",
        role: "발표자료 전체 디자인",
        tools: "PowerPoint",
        summary: "항공감시 데이터 통합 게이트웨이 국산화 기술개발 과제의 발표자료 23장을 디자인했습니다.",
        problem: "장비, 데이터 흐름, 성능 목표처럼 전문적인 기술 내용을 평가위원이 빠르게 따라갈 수 있어야 했습니다.",
        approach: "장 표지에 큰 번호를 두어 흐름을 나누고, 시스템 구성은 원형 다이어그램으로, 목표와 단계는 카드로 정리해 남색 한 가지 톤으로 묶었습니다.",
        result: "발표자료 23장 (16:9)",
        note: "제안·발표 자료라 외부 공유가 어려워 본문 텍스트는 블러 처리했습니다.",
        panels: 2,
        images: {
          main: "/works/swim/s01.webp",
          ratio: 16 / 9,
          frame: "doc",
          pages: [
            {
              title: "핵심 장면",
              items: [
                { src: "/works/swim/s02.webp", caption: "목차", frame: "plain", fit: "contain" },
                { src: "/works/swim/s03.webp", caption: "장 표지", frame: "plain", fit: "contain" },
                { src: "/works/swim/s05.webp", caption: "현장 문제와 해결 방안", frame: "plain", fit: "contain" },
                { src: "/works/swim/s07.webp", caption: "통합 게이트웨이 시스템 구성도", frame: "plain", fit: "contain" },
                { src: "/works/swim/s09.webp", caption: "운용 신뢰성 목표", frame: "plain", fit: "contain" },
                { src: "/works/swim/s12.webp", caption: "추진 체계 및 역할 분담", frame: "plain", fit: "contain" },
                { src: "/works/swim/s14.webp", caption: "단계별 확산 전략", frame: "plain", fit: "contain" },
                { src: "/works/swim/s15.webp", caption: "해외 진출", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "kazakhstan",
        project: "utm",
        client: "KAC",
        title: "카자흐스탄 UTM/UATM 개발 제안 요약서",
        period: "2026 · 51p · 영문",
        role: "기획 참여 · 디자인",
        tools: "PowerPoint, ChatGPT, Firefly, Freepik",
        summary: "해외 발주처에 한국공항공사의 UTM/UATM 역량을 소개하는 영문 제안 요약서입니다.",
        problem: "처음 만나는 해외 발주처가 기관의 실적과 기술을 짧은 시간 안에 이해할 수 있어야 했습니다.",
        approach: "대표 초안을 받아 구성과 메시지를 함께 정하고, 실적은 큰 숫자로, 구조와 지원 체계는 다이어그램 한 장으로 정리했습니다. 기체·관제 이미지는 AI 이미지 생성 후 KAC 레드 톤으로 보정했습니다.",
        result: "영문 제안 요약서 51쪽 (16:9) · 이후 계약 협의 단계로 진행",
        note: "제안·발표 자료라 외부 공유가 어려워 본문 텍스트는 블러 처리했습니다.",
        panels: 2,
        images: {
          main: "/works/kazakhstan/main.webp",
          ratio: 16 / 9,
          frame: "doc",
          pages: [
            {
              title: "핵심 장면",
              items: [
                { src: "/works/kazakhstan/detail-1.webp", caption: "First Mover · KAC 소개", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-2.webp", caption: "운영 실적 수치 강조", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-3.webp", caption: "KAC 중심 통합 지원 체계", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-4.webp", caption: "서비스 수준 협약(SLA)", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "정책 · 실증 · 운영 체계",
              items: [
                { src: "/works/kazakhstan/detail-5.webp", caption: "FAA UTM 정책 로드맵", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-6.webp", caption: "ICAO 국제 기준 체계", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-7.webp", caption: "K-UAM 실증 단계", frame: "plain", fit: "contain" },
                { src: "/works/kazakhstan/detail-8.webp", caption: "무중단 전환 워크플로", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "kuam-gc",
        project: "utm",
        client: "KAC 컨소시엄",
        title: "K-UAM GC 제안서 · 발표자료",
        featured: { pages: [1] },
        period: "2026 · 86p + 15p",
        role: "기획 참여 · 디자인",
        tools: "PowerPoint, ChatGPT, Firefly, Freepik",
        summary: "공공 입찰 제안서(A4 86쪽)와 발표 평가 자료(16:9 15쪽)를 하나의 디자인 시스템으로 만들었습니다.",
        problem: "같은 사업을 A4 세로 제안서와 16:9 발표자료, 판형이 다른 두 문서로 동시에 내야 했습니다.",
        approach: "장 표지, 키 포인트 상자, 인포그래픽 형식을 템플릿으로 먼저 정해 86쪽 전체에 적용하고, 같은 색과 아이소메트릭 공항 일러스트로 발표자료까지 이어 갔습니다.",
        result: "제안서 86쪽, 발표자료 15쪽",
        note: "제안·발표 자료라 외부 공유가 어려워 본문 텍스트는 블러 처리했습니다.",
        panels: 2,
        images: {
          main: "/works/kuam-gc/main.webp",
          ratio: 1700 / 950,
          frame: "plain",
          pages: [
            {
              title: "제안서 (A4)",
              layout: "row",
              items: [
                { src: "/works/kuam-gc/doc-1.webp", caption: "표지", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/doc-2.webp", caption: "장 표지 · 목차", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/doc-3.webp", caption: "제안 내용 인포그래픽", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/doc-4.webp", caption: "마스터 일정", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "발표자료 (16:9)",
              items: [
                { src: "/works/kuam-gc/deck-1.webp", caption: "표지", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/deck-2.webp", caption: "장 표지 · 아이소메트릭 공항", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/deck-3.webp", caption: "사업 이해", frame: "plain", fit: "contain" },
                { src: "/works/kuam-gc/deck-4.webp", caption: "핵심 과제 3카드", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
      {
        id: "ir",
        client: "PAL Networks",
        title: "IR · 투자 · 기술협력 제안",
        period: "2026 · 23p + 24p + 11p",
        role: "기획 참여 · 디자인",
        tools: "PowerPoint, ChatGPT, Firefly, Freepik",
        summary: "투자자, 정부 R&D, 대기업, 읽는 사람에 맞춰 회사의 기술과 사업을 다른 톤으로 정리했습니다.",
        problem: "기체(하드웨어)와 관제(소프트웨어)를 함께 하는 회사라는 점을, 대상마다 다른 관심사에 맞춰 설명해야 했습니다.",
        approach: "HW·SW 융합 구조, 생태계 여정, 시장 확장 단계를 각각 한 장의 다이어그램으로 정리하고, 같은 그리드와 컬러 위에서 대상에 따라 강조점을 바꿨습니다. 기체 이미지는 AI 이미지 생성 후 보정했습니다.",
        result: "IR 투자 계획안 23쪽, 투·융자연계 기술개발사업 24쪽, 한화에어로스페이스 기술협력 제안 11쪽",
        note: "제안·발표 자료라 외부 공유가 어려워 본문 텍스트는 블러 처리했습니다.",
        panels: 2,
        images: {
          main: "/works/ir/main.webp",
          ratio: 1440 / 972,
          frame: "plain",
          pages: [
            {
              title: "IR 투자 계획안",
              items: [
                { src: "/works/ir/detail-1.webp", caption: "하드웨어 · 소프트웨어 융합", frame: "plain", fit: "contain" },
                { src: "/works/ir/detail-2.webp", caption: "예약부터 비행까지, 생태계 여정", frame: "plain", fit: "contain" },
                { src: "/works/ir/detail-3.webp", caption: "시장 확장 단계", frame: "plain", fit: "contain" },
                { src: "/works/ir/detail-4.webp", caption: "특별자유화구역 실증 지도", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "투·융자연계 기술개발사업",
              items: [
                { src: "/works/ir/dcp-1.webp", caption: "통합 솔루션 소개", frame: "plain", fit: "contain" },
                { src: "/works/ir/dcp-2.webp", caption: "핵심 기술", frame: "plain", fit: "contain" },
                { src: "/works/ir/dcp-3.webp", caption: "인증 로드맵", frame: "plain", fit: "contain" },
                { src: "/works/ir/dcp-4.webp", caption: "제품 아키텍처", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "한화에어로스페이스 기술협력 제안",
              items: [
                { src: "/works/ir/hanwha-1.webp", caption: "통합 운용 구조", frame: "plain", fit: "contain" },
                { src: "/works/ir/hanwha-2.webp", caption: "플랫폼 구성", frame: "plain", fit: "contain" },
                { src: "/works/ir/hanwha-3.webp", caption: "단계별 도입 전략", frame: "plain", fit: "contain" },
                { src: "/works/ir/hanwha-4.webp", caption: "글로벌 확장", frame: "plain", fit: "contain" },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: "strategy",
    text: "Strategy",
    sub: "Requirements, structure, and screen specs",
    token: "--kw-strategy",
    badges: ["Requirements", "IA", "Process", "Screen Spec"],
    desc: "요구사항을 정리하고, 메뉴와 화면 구조를 설계하고,\n화면설계서로 남깁니다.",
    works: [
      {
        id: "kac-main",
        project: "utm",
        client: "KAC UTM",
        title: "로그인 후 메인화면 개편",
        featured: {},
        period: "2026",
        role: "기획 · UI 디자인",
        tools: "Figma",
        summary: "발주처 검토 의견에 따라 로그인 후 메인화면의 구성을 처음부터 다시 정리했습니다.",
        problem: "발주처 검토 의견과 원스톱드론서비스 유지 결정으로, 기존 메인화면의 지표 카드와 자동비행승인 신청내역이 더 이상 맞지 않게 되었습니다.",
        approach: "조종자에게 필요 없는 지표·비행구역 카드를 덜어내고, 안전 알림을 맨 위로 올렸습니다. 신청내역은 '비행승인·허가 현황' 하나의 목록으로 합쳤습니다.",
        result: "로그인 후 메인화면 개편안 (전 / 후)",
        panels: 2,
        images: {
          ratio: 1920 / 1435,
          compare: { before: "/works/kac-main/compare-before.webp", after: "/works/kac-main/compare-after.webp" },
          rearrange: [
            { label: "회원 정보", from: [15.5, 27, 16, 20.5], to: [18.5, 7, 62.5, 17.5], toLabel: "회원 정보 + 안전 알림" },
            { label: "신청 · 알림 내역", from: [33, 27, 34, 21.5], to: [18.5, 25.5, 46.5, 26], toLabel: "비행승인 · 허가 현황" },
            { label: "자동비행 신청 승인", from: [15.5, 69, 69, 15], to: [18.5, 25.5, 46.5, 26], toLabel: "비행승인 · 허가 현황" },
            { label: "서비스 바로가기", from: [15.5, 9.5, 68.5, 16], to: [18.5, 52.5, 62.5, 6.5], toLabel: "KAC 바로가기" },
            { label: "구독 서비스", from: [68, 27, 16.5, 21], to: [65.5, 25.5, 15.5, 26], toLabel: "등급 안내" },
            { label: "고객지원", from: [68, 51, 16.5, 9], to: [62.5, 60.5, 18.5, 22.5] },
            { label: "지표 카드", from: [33, 50, 34, 9.5] },
            { label: "관심 회랑", from: [15.5, 50, 16, 12] },
            { label: "공지사항 · 자료실 탭", to: [18.5, 60.5, 43, 22.5] },
          ],
          details: [
            { src: "/works/kac-main/detail-1.webp", caption: "개편 전" },
            { src: "/works/kac-main/detail-2.webp", caption: "개편안 1" },
            { src: "/works/kac-main/detail-3.webp", caption: "개편안 2" },
          ],
        },
        pins: [
          { x: 62, y: 12, text: "안전 알림을 화면 맨 위로" },
          { x: 24, y: 30, text: "흩어져 있던 신청내역을 '비행승인·허가 현황' 하나의 목록으로" },
          { x: 74, y: 38, text: "구독 유도 배너는 오른쪽에 유지" },
          { x: 30, y: 70, text: "공지사항·자료실은 탭으로 묶어 하단에 유지" },
        ],
      },
      {
        id: "kac-delivery",
        project: "utm",
        client: "KAC UTM",
        title: "배송 솔루션",
        period: "2026",
        role: "기획 · UI 디자인 · HTML 프로토타입",
        tools: "Figma, HTML/CSS",
        summary: "리서치 자료 없이 실제 배송 과정을 정리해, 조종자와 운영자 화면의 역할을 나눴습니다.",
        problem: "KAC UTM 솔루션 메뉴의 배송 화면을 새로 만들어야 했는데, 배송 과정에 대한 리서치 자료는 없었습니다.",
        approach: "주문부터 로버 수령, 드론 탑재, 배송점 착륙, 로버 배송까지 실제 과정을 5단계로 정리하고, 조종자는 제어, 운영자는 모니터링만 하도록 화면 역할을 나눴습니다.",
        result: "조종자·운영자 화면 배치안 각 3가지 (HTML 프로토타입)",
        panels: 2,
        images: {
          main: "/works/kac-delivery/main.webp",
          ratio: 2,
          details: [
            { src: "/works/kac-delivery/detail-1.webp", caption: "기획안 · 배송 5단계", frame: "doc" },
            { src: "/works/kac-delivery/detail-2.webp", caption: "1안 · 정보패널 분할형" },
            { src: "/works/kac-delivery/detail-3.webp", caption: "2안 · 하단 목록바형" },
            { src: "/works/kac-delivery/detail-4.webp", caption: "3안 · 하단 통합조종콘솔형" },
          ],
          detailLayout: "feature-left",
        },
        pins: [
          { x: 24, y: 3, text: "배치 컨셉 3가지를 탭으로 바로 비교" },
          { x: 30, y: 48, text: "지도 위에 드론·로버 위치와 비행 경로" },
          { x: 69, y: 50, text: "드론 영상과 배송점 CCTV를 한 화면에" },
          { x: 88, y: 14, text: "비행 제어는 조종자 화면에만" },
        ],
      },
      {
        id: "cju",
        hidden: true,
        client: "청주대학교",
        title: "항공우주 부트캠프사업단 홈페이지",
        period: "2025",
        role: "기획 · 화면설계서 · 퍼블리싱",
        tools: "PowerPoint, HTML/CSS",
        summary: "메뉴 구조와 회원 정책부터 화면설계서까지 직접 정리하고 사이트로 구축했습니다.",
        problem: "사업단 홈페이지를 새로 만들면서, 메인 요구사항과 교육과정·신청 같은 콘텐츠를 화면 구조로 정리해야 했습니다.",
        approach: "1·2depth 메뉴 구조와 아이디·비밀번호·이메일 입력 정책을 정하고, 화면마다 기능 설명을 담은 UI 설계서를 작성했습니다.",
        result: "UI 설계서 34쪽, 홈페이지 퍼블리싱",
        panels: 2,
        images: {
          main: "/works/cju/main.webp",
          ratio: 2267 / 1161,
          frame: "doc",
          details: [
            { src: "/works/cju/detail-1.webp", caption: "메뉴 구조", frame: "doc" },
            { src: "/works/cju/detail-2.webp", caption: "아이디 · 비밀번호 정책", frame: "doc" },
            { src: "/works/cju/detail-3.webp", caption: "메인 화면 설계", frame: "doc" },
            { src: "/works/cju/detail-4.webp", caption: "관리자 · 회원 목록", frame: "doc" },
          ],
        },
      },
      {
        id: "uam-booking",
        title: "도심항공교통(UAM) 예약",
        period: "2023",
        role: "기획 · 화면설계",
        tools: "PowerPoint",
        summary: "관제 시스템 안에서 UAM 탑승권을 예약하는 흐름을 4단계로 설계했습니다.",
        problem: "드론 관제 시스템에 도심항공교통(UAM) 예약 기능을 새로 붙여야 했습니다.",
        approach: "조회 → 선택 → 탑승정보 입력 → 결제 4단계로 흐름을 나누고, 출발지·도착지 버티포트 선택과 최근 조회 여정 화면을 설계했습니다.",
        result: "화면설계서 24쪽",
        panels: 2,
        images: {
          main: "/works/uam-booking/main.webp",
          ratio: 2544 / 1761,
          frame: "doc",
          details: [
            { src: "/works/uam-booking/detail-1.webp", caption: "출발지 선택", frame: "doc" },
            { src: "/works/uam-booking/detail-2.webp", caption: "날짜 선택", frame: "doc" },
            { src: "/works/uam-booking/detail-3.webp", caption: "항공편 선택", frame: "doc" },
            { src: "/works/uam-booking/detail-4.webp", caption: "예약 완료", frame: "doc" },
          ],
        },
      },
    ],
  },
];

/** 챕터의 가로 장 목록: [표지, 대표작 개요, (대표작 상세), ..., 그 밖의 작업 카드] */
export type Panel =
  | { kind: "cover" }
  | { kind: "work"; work: Work; index: number }
  | { kind: "detail"; work: Work; index: number; page: number }
  | { kind: "more"; items: { work: Work; index: number }[] };

/** 화면에 보이는 순서: 대표작 먼저, 나머지는 데이터 순서대로 */
export const displayOrder = (chapter: Chapter) => {
  const idx = chapter.works.map((_, i) => i).filter((i) => !chapter.works[i].hidden);
  return [...idx.filter((i) => chapter.works[i].featured), ...idx.filter((i) => !chapter.works[i].featured)];
};

/** 목차·번호 표시용 순번 (1부터) */
export const displayNo = (chapter: Chapter, workIndex: number) => displayOrder(chapter).indexOf(workIndex) + 1;

export const panelsOf = (chapter: Chapter): Panel[] => {
  const list: Panel[] = [{ kind: "cover" }];
  const rest: { work: Work; index: number }[] = [];
  displayOrder(chapter).forEach((index) => {
    const work = chapter.works[index];
    if (!work.featured) return void rest.push({ work, index });
    list.push({ kind: "work", work, index });
    const pages = work.images?.pages;
    if (pages) {
      const keep = work.featured.pages ?? pages.map((_, i) => i);
      keep.forEach((page) => list.push({ kind: "detail", work, index, page }));
    } else if (work.panels === 2) list.push({ kind: "detail", work, index, page: 0 });
  });
  if (rest.length) list.push({ kind: "more", items: rest });
  return list;
};

/** 목차·내비용 전체 이름 */
export const fullTitle = (w: Work) => (w.client ? `${w.client} · ${w.title}` : w.title);

/** 작업물로 이동할 장 번호 (대표작이 아니면 카드 모음 장) */
export const workPanelIndex = (chapter: Chapter, workIndex: number) =>
  panelsOf(chapter).findIndex((p) => (p.kind === "work" && p.index === workIndex) || (p.kind === "more" && p.items.some((x) => x.index === workIndex)));

/** 카드 썸네일 */
export const coverImage = (w: Work) => w.images?.main ?? w.images?.compare?.after ?? w.images?.pages?.[0]?.items[0]?.src ?? w.images?.details?.[0]?.src;

/** 라이트박스로 넘겨 볼 이미지 전체 */
export const workGallery = (w: Work) => {
  const img = w.images;
  const list: { src: string; caption: string }[] = [];
  if (img?.compare) list.push({ src: img.compare.before, caption: "개편 전" }, { src: img.compare.after, caption: "개편 후" });
  else if (img?.main) list.push({ src: img.main, caption: "대표 이미지" });
  img?.pages?.forEach((pg) => pg.items.forEach((d) => list.push({ src: d.src, caption: `${pg.title} · ${d.caption}` })));
  if (!img?.pages) img?.details?.forEach((d) => list.push({ src: d.src, caption: d.caption }));
  w.extras?.forEach((x) => list.push({ src: x.src, caption: x.caption }));
  return list;
};

/** 챕터 id로 찾기 (순서가 바뀌어도 안전) */
export const chapterIndex = (id: string) => CHAPTERS.findIndex((c) => c.id === id);
