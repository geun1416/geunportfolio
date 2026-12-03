// 2016–2026 작업 목록 — 다녔던 회사별로 묶어 연도순 (썸네일은 원본 코드에서 다시 띄워 캡처)
export type Company = { id: string; name: string; period: string };

export const COMPANIES: Company[] = [
  { id: "pal", name: "PAL Networks", period: "2019.01 — 현재" },
  { id: "efront", name: "(주)이프론트", period: "2017.04 — 2017.07" },
  { id: "enerwiz", name: "(주)에너위즈", period: "2016.01 — 2016.12" },
];

export type ArchiveItem = {
  company: Company["id"];
  year: string;
  title: string;
  client?: string;
  type: "Web" | "Mobile Web" | "App" | "Commerce";
  role: string[];
  thumb?: string;
  device?: "desktop" | "mobile";
};

export const ARCHIVE: ArchiveItem[] = [
  { company: "pal", year: "2024–", title: "드론교통관리 시스템 KAC UTM", client: "한국공항공사", type: "Web", role: ["기획", "디자인", "퍼블리싱"] },
  { company: "pal", year: "2024", title: "항공교통데이터포털 통계분석 시스템", client: "국토교통부", type: "Web", role: ["퍼블리싱"], thumb: "atfm-stats", device: "desktop" },
  { company: "pal", year: "2023", title: "항공권 예약 엔진(IBE)", client: "섬에어", type: "Web", role: ["퍼블리싱"] },
  { company: "pal", year: "2022", title: "군 감항인증 교육과정 홈페이지", type: "Web", role: ["퍼블리싱"] },
  { company: "pal", year: "2021", title: "위치 공유 앱 '날봐'", client: "사내 프로젝트", type: "App", role: ["디자인", "퍼블리싱"], thumb: "nalbwa", device: "mobile" },
  { company: "pal", year: "2021", title: "청소년 SW 경진대회 메타버스", client: "KB국민은행", type: "Web", role: ["기획", "디자인", "퍼블리싱"], thumb: "kbsc", device: "desktop" },
  { company: "pal", year: "2021", title: "항공권 예약 OTA '캐플릭스'", client: "제주패스", type: "Mobile Web", role: ["퍼블리싱"], thumb: "capflix", device: "desktop" },
  { company: "pal", year: "2020", title: "방역 QR 출입관리 모바일웹", client: "인천관광공사", type: "Mobile Web", role: ["기획", "디자인", "퍼블리싱"], thumb: "incheon", device: "mobile" },
  { company: "pal", year: "2020", title: "QR 출입 인증 시스템", client: "현대자동차", type: "Mobile Web", role: ["기획", "디자인", "퍼블리싱"] },
  { company: "pal", year: "2019–20", title: "항공사 홈페이지 · 모바일", client: "하이에어", type: "Mobile Web", role: ["퍼블리싱"], thumb: "hiair", device: "mobile" },
  { company: "pal", year: "2019", title: "회사 홈페이지 (이전 버전)", client: "PAL Networks", type: "Web", role: ["기획", "디자인", "퍼블리싱"], thumb: "pal-old", device: "desktop" },
  { company: "efront", year: "2017", title: "웹 에이전시 · 웹디자인 사원", type: "Web", role: ["웹디자인"] },
  { company: "enerwiz", year: "2016", title: "상세페이지 · 상품 디자인", type: "Commerce", role: ["상세페이지", "상품 디자인"] },
];
