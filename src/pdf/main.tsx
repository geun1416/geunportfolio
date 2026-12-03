import { createRoot } from "react-dom/client";
import PdfDoc from "./PdfDoc";
import PdfV2 from "./PdfV2";

// PDF 전용 페이지 (A4 가로). scripts/make-pdf.mjs가 이 화면을 인쇄해 PDF로 만듦
// 기본 = 새 웹(v2) 구성, ?v=old 또는 ?v=commerce = 이전 구성
const v = new URLSearchParams(window.location.search).get("v");
createRoot(document.getElementById("root")!).render(v === "old" || v === "commerce" ? <PdfDoc /> : <PdfV2 />);
