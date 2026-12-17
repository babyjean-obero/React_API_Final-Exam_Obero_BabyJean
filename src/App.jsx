
import { useState, useEffect } from "react";
import "./App.css";

import HOME from "./Pages/HOME/HOME";
import ABOUT from "./Pages/ABOUT/ABOUT";
import CONTACT from "./Pages/CONTACT/CONTACT";

function App() {
  const [page, setPage] = useState(
    window.location.hash.replace("#", "") || "home"
  );

  function navigate(newPage) {
    window.location.hash = newPage;
    setPage(newPage);
  }

  useEffect(() => {
    function handleHashChange() {
      setPage(
        window.location.hash.replace("#", "") || "home"
      );
    }

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <div className="container">
      <header>
        <nav>
          <a
            href="#home"
            className={page === "home" ? "active" : ""}
            onClick={() => navigate("home")}
          >
            HOME
          </a>

          <a
            href="#about"
            className={page === "about" ? "active" : ""}
            onClick={() => navigate("about")}
          >
            ABOUT
          </a>

          <a
            href="#contact"
            className={page === "contact" ? "active" : ""}
            onClick={() => navigate("contact")}
          >
            CONTACT
          </a>
        </nav>
      </header>

      <main>
        {page === "home" && <HOME />}
        {page === "about" && <ABOUT />}
        {page === "contact" && <CONTACT />}
      </main>

      <footer>
        <p>AnimeVerse | Anime Character Collection</p>
        <p>Powered by AniList API</p>
      </footer>
    </div>
  );
}

export default App;
