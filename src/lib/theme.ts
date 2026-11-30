export type Theme = "light" | "dark";

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent<Theme>("themechange", { detail: theme }));
};

// 버튼으로 바꾼 테마는 이번 방문에만 적용 (저장하지 않음 → 다음 방문은 다시 시스템 설정)
export const setTheme = (theme: Theme) => apply(theme);

// 시스템 설정이 바뀌면 그대로 따라감
export const watchSystemTheme = () => {
  try {
    localStorage.removeItem("theme"); // 예전 버전에서 저장된 선택 정리
  } catch {
    /* 저장소 접근 불가 환경 */
  }
  const mq = media();
  const onChange = () => apply(mq.matches ? "dark" : "light");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
