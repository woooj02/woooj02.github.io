import "./App.css";
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import TITLES from "./titles.json";
import Navbar from "./Pages/Home/Navbar";
import Home from "./Pages/Home/Homescreen";
import Gallery from "./Pages/Home/Gallery";
import AboutMe from "./Pages/Home/AboutMe";
import Blog from "./Pages/Home/Blog";
import ContactMe from "./Pages/Home/ContactMe";
import Freelance from "./Pages/Freelance";
import Footer from "./Pages/Home/Footer";
import BlogPost from "./Pages/Blog/Post";
import FocusPage from "./Pages/Focus/FocusPage";
import { FOCUS, rememberFocus } from "./Pages/Focus/focus";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    rememberFocus(pathname);
    const route = pathname.replace(/(.)\/+$/, "$1");
    const title = TITLES[route] || FOCUS[route.slice(1)]?.title;
    if (title) document.title = title; // blog posts set their own
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<main className="page"><Gallery eyebrow="Projects" heading="Everything I've built" sub="Shipped products, hackathon builds, open-source work and earlier projects. Pick a category, or open any project for the full write-up and links." /></main>} />
          <Route path="/about" element={<main className="page"><AboutMe /></main>} />
          <Route path="/blog" element={<main className="page"><Blog /></main>} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/freelance" element={<main className="page"><Freelance /></main>} />
          <Route path="/hire" element={<Navigate to="/freelance" replace />} />
          <Route path="/contact" element={<main className="page"><ContactMe /></main>} />
          {Object.keys(FOCUS).map((id) => (
            <Route key={id} path={`/${id}`} element={<FocusPage id={id} />} />
          ))}
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
