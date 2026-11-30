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
  /** 웹에서 크게 보여 줄 대표작. pages: 남길 상세 장 번호 (없으면 전부). 대표작이 아니면 챕터 끝 카드로 모임 */
  featured?: { pages?: number[] };
};

export type Pin = { x: number; y: number; text: string };
/** screen = 브라우저 창, doc = 종이 문서, plain = 틀 없이 이미지만 (인쇄물·사진) */
export type Frame = "screen" | "doc" | "plain";
/** fit: contain = 자르지 않고 전체를 보여 줌, width = 가로를 꽉 채우고 위에서부터 (긴 페이지) */
export type Detail = { src: string; caption: string; frame?: Frame; fit?: "contain" | "width"; widget?: "tokens" };
/** feature-left: 첫 장 왼쪽 크게 / feature-top: 첫 장 위에 가로로 크게 / row: 한 줄 / gallery: 4×2 / top-wide: 위 여러 장 + 아래 가로 한 장 */
export type Layout = "feature-left" | "feature-top" | "row" | "gallery" | "top-wide";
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
        id: "detail-page",
        client: "개인 작업",
        title: "쇼핑몰 상세페이지",
        period: "2026",
        role: "기획 · 디자인 · AI 이미지 생성 후 보정",
        tools: "Figma, Photoshop, ChatGPT, Firefly",
        summary: "니트 신상품 하나를 860px 쇼핑몰 상세페이지로, 첫 화면부터 구매 정보까지 한 흐름으로 만들었습니다.",
        problem: "모델컷 17장을 그냥 나열하면 핏·디테일·컬러처럼 고객이 궁금한 정보가 묻혀 버렸습니다.",
        approach: "메인 → 상품 소개 → 디테일 → 핏 → 컬러 → 코디 → 관리 방법 순서로 정보를 나누고, 컷마다 역할을 정해 배치했습니다. 모델컷은 AI로 생성한 뒤 색감과 조명 톤을 보정해 네 가지 컬러를 한 세트로 맞췄습니다.",
        result: "상세페이지 1종 (860px), 컬러 4종 컷 구성",
        note: "가상 브랜드(MOSSY ROOM)로 만든 개인 작업입니다.",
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
        id: "print",
        title: "홍보물 · 배너 디자인",
        period: "",
        role: "디자인",
        tools: "",
        summary: "회사와 발주처의 리플렛, 포스터, 전시 부스, 시즌·이벤트 이미지와 쇼핑몰용 웹 배너를 만들었습니다.",
        problem: "전시와 홍보 자리마다 UTM·UAM 사업을 짧은 시간 안에 설명할 인쇄물이 필요했습니다.",
        approach: "사업 소개, 핵심 기능, 실적을 한 장 안에서 나눠 보여 주고, 행사 성격에 맞춰 색과 이미지를 정했습니다.",
        result: "리플렛 2종, 포스터 2종, 전시 부스, 시즌·이벤트 이미지, 웹 배너 세트 4종(개인 작업)",
        featured: { pages: [2, 0] },
        panels: 2,
        images: {
          main: "/works/print/web-pc.webp",
          ratio: 1920 / 720,
          frame: "plain",
          pages: [
            {
              title: "리플렛 · 포스터",
              layout: "row",
              items: [
                { src: "/works/print/leaflet-pal.webp", caption: "PAL Networks 리플렛", frame: "plain", fit: "contain" },
                { src: "/works/print/leaflet-kac.webp", caption: "KAC UTM 리플렛", frame: "plain", fit: "contain" },
                { src: "/works/print/poster-utm.webp", caption: "UTM/UATM 관제시스템 포스터", frame: "plain", fit: "contain" },
                { src: "/works/print/poster-kpav.webp", caption: "K-PAV 실증 플랫폼 포스터", frame: "plain", fit: "contain" },
              ],
            },
            {
              title: "전시 · 시즌 이미지",
              items: [{ src: "/works/print/collage.webp", caption: "전시 부스 · UTM 멤버십 이벤트 · 새해 인사 · 우주인재양성허브 배너", frame: "plain", fit: "contain" }],
            },
            {
              title: "웹 배너 세트 (개인 작업)",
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
        client: "개인 작업",
        title: "향수 패키지 디자인",
        period: "2026",
        role: "디자인 · 전개도 · 목업(AI 이미지 생성)",
        tools: "",
        summary: "가상 향수 브랜드의 50mL 단상자를 전개도부터 제품 목업까지 디자인했습니다.",
        problem: "화면용 디자인과 달리, 접었을 때 면마다 어떻게 보이는지까지 생각해야 했습니다.",
        approach: "역방향 턱넣기 구조로 칼선·접는선·도련을 잡고, 정면에는 아치 창 안의 보틀, 옆면에는 향의 흐름, 뒷면에는 사용 방법과 표기사항 자리를 배치했습니다.",
        result: "단상자 전개도 1종, 제품 목업",
        note: "가상 브랜드(AUVELLE) 개인 작업입니다. 표기사항은 예시이며, 목업은 AI 이미지 생성으로 만들었습니다.",
        panels: 2,
        images: {
          main: "/works/package/main.webp",
          ratio: 1448 / 1086,
          frame: "plain",
          details: [{ src: "/works/package/dieline.webp", caption: "전개도 · 칼선 / 접는선 / 도련", frame: "plain", fit: "contain" }],
        },
      },
      {
        id: "freelance",
        title: "프리랜서 작업",
        period: "",
        role: "디자인 · AI 이미지 생성 후 보정",
        tools: "Photoshop, Illustrator, Figma, ChatGPT, Firefly, Freepik",
        summary: "쇼핑몰 상품 이미지부터 로고, 이벤트 포스터, 현수막까지 외주 디자인을 맡았습니다.",
        problem: "의뢰마다 온라인용·인쇄용으로 쓰임이 달랐습니다.",
        approach: "니트 상품은 AI로 모델컷을 생성한 뒤 색감·조명 톤을 보정해 색상 네 가지를 한 세트로 맞췄고, 로고·포스터·현수막은 의뢰처 업종에 맞춰 디자인했습니다.",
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
        id: "kazakhstan",
        client: "KAC",
        title: "카자흐스탄 UTM/UATM 개발 제안 요약서",
        period: "2026 · 51p · 영문",
        role: "기획 참여 · 디자인",
        tools: "PowerPoint, ChatGPT, Firefly, Freepik",
        summary: "해외 발주처에 한국공항공사의 UTM/UATM 역량을 소개하는 영문 제안 요약서입니다.",
        problem: "처음 만나는 해외 발주처가 기관의 실적과 기술을 짧은 시간 안에 이해할 수 있어야 했습니다.",
        approach: "대표 초안을 받아 구성과 메시지를 함께 정하고, 실적은 큰 숫자로, 구조와 지원 체계는 다이어그램 한 장으로 정리했습니다. 기체·관제 이미지는 생성형 AI로 만든 뒤 KAC 레드 톤으로 보정했습니다.",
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
        approach: "HW·SW 융합 구조, 생태계 여정, 시장 확장 단계를 각각 한 장의 다이어그램으로 정리하고, 같은 그리드와 컬러 위에서 대상에 따라 강조점을 바꿨습니다. 기체 이미지는 생성형 AI로 만든 뒤 보정했습니다.",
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
  const idx = chapter.works.map((_, i) => i);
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
