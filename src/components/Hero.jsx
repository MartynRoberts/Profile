import CVLink from "./CVLink";

export default function Hero() {
  return (
    <div className="intro">
      <h1>Senior web developer</h1>
      <p>I’ve built WordPress sites for small businesses and a shared e-commerce platform for seven UK retail brands. My recent work includes web applications built with React, Next.js and TypeScript.</p>
      <div className="actions">
        <CVLink location="Hero" />
        <a href="#contact">Get in touch <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
