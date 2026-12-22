import { useEffect, useRef } from "react";
import { caseStudies } from "../data/caseStudies";
import { trackEvent } from "../utils/analytics";

export default function SelectedWork() {
  const introRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackEvent("Projects Section Viewed");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(introRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work">
      <h2 id="projects" ref={introRef}>Selected work</h2>
      {caseStudies.map(({ slug, path, illustration, title, summary, context, technologies }, index) => (
        <article key={slug}>
          <img
            src={illustration}
            width="480"
            height="360"
            alt=""
            loading={index ? "lazy" : "eager"}
            fetchPriority={index === 0 ? "high" : undefined}
          />
          <div>
            <p className="context">{context}</p>
            <h3><a href={path}>{title}</a></h3>
            <p>{summary}</p>
            <ul>{technologies.map(item => <li key={item}>{item}</li>)}</ul>
            <a href={path}>View case study<span className="sr-only"> for {title}</span> <span className="case-arrow" aria-hidden="true">→</span></a>
          </div>
        </article>
      ))}
    </section>
  );
}
