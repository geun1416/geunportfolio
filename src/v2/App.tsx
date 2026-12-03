import { useEffect, useState } from "react";
import { watchSystemTheme } from "../lib/theme";
import Home from "./Home";
import WorkPage from "./WorkPage";
import GroupPage from "./GroupPage";
import Enter from "../components/Enter/Enter";
import Sound from "../components/Sound/Sound";
import Snow from "../components/Snow/Snow";
import { isXmas } from "../lib/season";

// 주소 해시로 화면 전환: #/ = 첫 화면, #/work/아이디 = 작업 페이지, #/about 등 = 첫 화면의 해당 위치
const parse = () => location.hash.replace(/^#/, "") || "/";

function App() {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    const stop = watchSystemTheme();
    return () => stop();
  }, []);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const m = route.match(/^\/work\/([\w-]+)/);
  const g = route.match(/^\/group\/([\w-]+)/);
  return (
    <>
      <Enter />
      {isXmas && <Snow />}
      <header className="v2-head">
        <div className="v2-wrap v2-head__in">
          <a className="v2-logo" href="#/">
            Kim Jieun
            {isXmas && (
              <svg className="v2-holly" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 13c-2-5-7-6-9-4 2 0 3 2 2 4 2-1 4 0 4 2 1-1 2-2 3-2z" />
                <path d="M12 13c2-5 7-6 9-4-2 0-3 2-2 4-2-1-4 0-4 2-1-1-2-2-3-2z" />
                <circle cx="10.4" cy="14.6" r="1.7" />
                <circle cx="13.6" cy="14.6" r="1.7" />
                <circle cx="12" cy="12.4" r="1.7" />
              </svg>
            )}
          </a>
          <div className="v2-head__right">
            <nav className="v2-nav">
              <a href="#/work">Work</a>
              <a href="#/about">About</a>
              <a href="#/contact">Contact</a>
            </nav>
            <Sound />
          </div>
        </div>
      </header>
      {m ? <WorkPage id={m[1]} /> : g ? <GroupPage id={g[1]} /> : <Home section={route.slice(1)} />}
    </>
  );
}

export default App;
