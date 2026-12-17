import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { notFoundMeta, pageMeta } from "../data/site";

function Layout() {
  const location = useLocation();
  const { pathname, search } = location;

  useEffect(() => {
    const meta = pageMeta[pathname] ?? notFoundMeta;
    document.title = meta.title;

    if (!new URLSearchParams(search).has("area")) {
      window.scrollTo(0, 0);
    }
  }, [pathname, search]);

  const skipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById("conteudo");
    if (main) {
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: "start" });
    }
  };

  return (
    <div className="site">
      <a className="skip-link" href="#conteudo" onClick={skipToContent}>
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
