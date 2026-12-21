import { trackEvent } from "../utils/analytics";

export default function CVLink({ location }) {
  return (
    <a href="/martyn-roberts-cv.pdf" download="Martyn Roberts CV.pdf"
      onClick={() => trackEvent("CV Downloaded", { location })}>
      Download CV <span aria-hidden="true">↓</span>
    </a>
  );
}
