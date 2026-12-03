import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  server: { port: 3002, open: true },
  // index.html = 메인(디자인 중심 새 버전), v1/index.html = 이전 버전(/v1/), v2/index.html = 예전 /v2/ 주소를 메인으로 넘김, pdf.html = PDF로 인쇄하는 화면
  build: { rollupOptions: { input: { main: resolve(__dirname, "index.html"), pdf: resolve(__dirname, "pdf.html"), v1: resolve(__dirname, "v1/index.html"), v2: resolve(__dirname, "v2/index.html") } } },
});
