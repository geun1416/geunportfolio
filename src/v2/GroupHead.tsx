import type { Group } from "./data";

// 묶음 제목 · 기간 · 한 줄 설명 · 진행 흐름
function GroupHead({ g, as = "h3", count }: { g: Group; as?: "h1" | "h3"; count?: number }) {
  const H = as;
  return (
    <div className="v2-group__head">
      <H className="v2-group__title">
        {g.title}
        {g.period && <span>{g.period}</span>}
      </H>
      <p className="v2-group__lead">{g.lead}</p>
      {g.flow && <p className="v2-group__flow">{g.flow}</p>}
      {count !== undefined && <p className="v2-group__count">작업 {count}개</p>}
    </div>
  );
}

export default GroupHead;
