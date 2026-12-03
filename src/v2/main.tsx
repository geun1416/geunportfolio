import { createRoot } from "react-dom/client";
import App from "./App";
import "../styles/reset.css";
import "../styles/common.css";
import "./v2.css";
import { isXmas } from "../lib/season";

if (isXmas) document.documentElement.classList.add("xmas");

// 디자인 중심 새 버전: 썸네일 그리드 → 작업 페이지 (가로 스크롤·휠 제어 없음)
createRoot(document.getElementById("root")!).render(<App />);
