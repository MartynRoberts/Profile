import CVLink from "./CVLink";
import { availability } from "../data/availability";

export default function Hero() {
  return (
    <div className="intro">
      {availability.visible && (
        <p className="availability">{availability.label}</p>
      )}
      <h1>Senior web developer</h1>
      <p>
        From bespoke WordPress websites to a shared e-commerce platform
        supporting seven UK retail brands, my experience spans a wide range of
        web development. Recent projects include applications built with React,
        Next.js and TypeScript.
      </p>
      <div className="actions">
        <CVLink location="Hero" />
        <a href="#contact">
          Get in touch <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
