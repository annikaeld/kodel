import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const location = useLocation();

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    function resetScroll() {
      const target = document.getElementById(location.hash.slice(1));

      if (target) {
        target.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }

    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) resetScroll();
    }

    resetScroll();

    window.addEventListener("pageshow", handlePageShow);

    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [location]);
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
