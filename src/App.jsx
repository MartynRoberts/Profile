import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import SelectedWork from "./components/SelectedWork";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";
import CaseStudy from "./components/CaseStudy";
import { findCaseStudy } from "./data/caseStudies";

function App({ pathname = "/" }) {
  const study = findCaseStudy(pathname);
  return (
    <div className="mx-auto max-w-6xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <Header homePrefix={study ? "/" : ""} />
      <main id="main-content" tabIndex={-1} className="scroll-mt-20">
        {study ? <CaseStudy study={study} /> : (
          <>
            <Hero />
            <SelectedWork />
            <Experience />
            <Skills />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
