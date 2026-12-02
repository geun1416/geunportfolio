import { useEffect, useState } from "react";
import { watchSystemTheme } from "../lib/theme";
import Home from "./Home";
import WorkPage from "./WorkPage";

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
  return (
    <>
      <header className="v2-head">
        <div className="v2-wrap v2-head__in">
          <a className="v2-logo" href="#/">
            Kim Jieun
          </a>
          <nav className="v2-nav">
            <a href="#/work">Work</a>
            <a href="#/about">About</a>
            <a href="#/contact">Contact</a>
          </nav>
        </div>
      </header>
      {m ? <WorkPage id={m[1]} /> : <Home section={route.slice(1)} />}
    </>
  );
}

export default App;
