// 크리스마스 시즌(12/1 ~ 1/6)에만 켜지는 장식. 주소에 ?xmas=1 / ?xmas=0 을 붙이면 날짜와 상관없이 확인 가능
export const isXmas = (() => {
  const q = new URLSearchParams(location.search).get("xmas");
  if (q === "1") return true;
  if (q === "0") return false;
  const d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
})();
