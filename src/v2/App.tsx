import { useEffect, useState } from "react";
import Home from "./Home";
import WorkPage from "./WorkPage";
import GroupPage from "./GroupPage";
import ToTop from "./ToTop";
import Enter from "../components/Enter/Enter";
import Sound from "../components/Sound/Sound";
import Snow from "../components/Snow/Snow";
import { Garland } from "../components/Xmas/Xmas";
import SnowCursor from "../components/Xmas/SnowCursor";
import ThemeToggle from "../components/ThemeToggle/ThemeToggle";
import { isXmas } from "../lib/season";

// 주소 해시로 화면 전환: #/ = 첫 화면, #/work/아이디 = 작업 페이지, #/about 등 = 첫 화면의 해당 위치
const parse = () => location.hash.replace(/^#/, "") || "/";

function App() {
  const [route, setRoute] = useState(parse);
  // 금빛 반짝이는 인사 화면에서만, 들어간 뒤에는 눈만 내림
  const [entering, setEntering] = useState(true);
  useEffect(() => {
    const on = () => setEntering(false);
    window.addEventListener("site:enter", on);
    return () => window.removeEventListener("site:enter", on);
  }, []);

  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  // 로고를 누르면 인사 화면을 다시 띄움 (key를 바꿔 새로 그림)
  const [introKey, setIntroKey] = useState(0);
  const toIntro = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.hash && location.hash !== "#/") history.pushState(null, "", "#/");
    setRoute("/");
    window.scrollTo(0, 0);
    setEntering(true);
    setIntroKey((k) => k + 1);
  };

  const m = route.match(/^\/work\/([\w-]+)/);
  const g = route.match(/^\/group\/([\w-]+)/);
  return (
    <>
      <Enter key={introKey} />
      {isXmas && <Snow sparkle={entering} />}
      {isXmas && window.matchMedia("(hover: hover) and (pointer: fine)").matches && <SnowCursor />}
      <header className="v2-head">
        <div className="v2-wrap v2-head__in">
          <a className="v2-logo" href="#/" onClick={toIntro}>
            Kim Jieun
          </a>
          <div className="v2-head__right">
            <nav className="v2-nav">
              <a href="#/work">Work</a>
              <a href="#/about">About</a>
              <a href="#/contact">Contact</a>
            </nav>
            <Sound />
            <ThemeToggle />
          </div>
        </div>
        {isXmas && <Garland />}
      </header>
      {m ? <WorkPage id={m[1]} /> : g ? <GroupPage id={g[1]} /> : <Home section={route.slice(1)} />}
      <ToTop />
    </>
  );
}

export default App;
