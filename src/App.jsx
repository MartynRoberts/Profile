import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import SelectedWork from "./components/SelectedWork";
import Contact from "./components/Contact";

function App({ caseStudy }) {
  return (
    <div className="wrap">
      <a
        href="#main-content"
        className="skip"
      >
        Skip to main content
      </a>
      <Header homePrefix={caseStudy ? "/" : ""} />
      <main id="main-content" tabIndex={-1} className={caseStudy ? "study" : "home"}>
        {caseStudy ?? (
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
    </div>
  );
}

export default App;
