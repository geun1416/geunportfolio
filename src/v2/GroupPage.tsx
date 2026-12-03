import { useEffect } from "react";
import Card from "./Card";
import GroupHead from "./GroupHead";
import { GROUPS, groupById, groupItems } from "./data";

// 묶음 페이지: 묶음 안의 작업 전부
function GroupPage({ id }: { id: string }) {
  const g = groupById(id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!g) {
    return (
      <main className="v2-wrap v2-ph">
        <a className="v2-back" href="#/work">← 전체 작업</a>
      </main>
    );
  }
  const others = GROUPS.filter((x) => x.id !== g.id);
  return (
    <main className="v2-wrap v2-gp">
      <a className="v2-back" href="#/work">
        <span aria-hidden="true">←</span> 전체 작업
      </a>
      <GroupHead g={g} as="h1" count={g.ids.length} />
      <ul className="v2-grid">
        {groupItems(g).map((it) => (
          <li key={it.work.id}>
            <Card item={it} />
          </li>
        ))}
      </ul>
      <nav className="v2-gp__others" aria-label="다른 묶음">
        {others.map((x) => (
          <a key={x.id} href={`#/group/${x.id}`}>
            {x.title} <span aria-hidden="true">→</span>
          </a>
        ))}
      </nav>
    </main>
  );
}

export default GroupPage;
