import { useEffect, useRef } from "react";
import { caseStudies, caseStudyAction } from "../data/caseStudies";
import { trackEvent } from "../utils/analytics";
import ExternalLink from "./UI/ExternalLink";
import { H2 } from "./UI/Header";
import Section from "./UI/Section";
import TechnologyTags from "./UI/TechnologyTags";

const focus =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark";

function ProjectPreview({ project, reverse }) {
  const { title, path, live, preview } = project;
  const { cover, mediumCover, thumbnail, alt, classification, description, technologies } =
    preview;

  return (
    <article
      className="grid items-center gap-6 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-12 lg:data-[reverse=true]:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]"
      data-reverse={reverse}
    >
      <a
        href={path}
        aria-label={`View case study: ${title}`}
        className={`block overflow-hidden border border-slate-200 bg-slate-50 hover:border-theme motion-safe:transition-colors ${focus} ${reverse ? "lg:order-2" : ""}`}
      >
        <img
          src={cover}
          srcSet={`${thumbnail} 320w, ${mediumCover} 640w, ${cover} 960w`}
          sizes="(min-width: 1152px) 581px, (min-width: 1024px) 52vw, calc(100vw - 48px)"
          alt={alt}
          width="960"
          height="660"
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </a>

      <div className="min-w-0">
        <p className="font-serif text-xs font-medium uppercase tracking-wider text-theme-dark">
          {classification}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          <a
            href={path}
            className={`hover:underline underline-offset-4 ${focus}`}
          >
            {title}
          </a>
        </h3>
        <p className="mt-3 max-w-prose leading-7 text-slate-600">
          {description}
        </p>
        <TechnologyTags stack={technologies} />

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={path}
            aria-label={`View case study: ${title}`}
            className={`${caseStudyAction} gap-2 motion-safe:transition-colors`}
          >
            View case study <span aria-hidden="true">→</span>
          </a>
          {live && (
            <ExternalLink
              href={live}
              aria-label={`View live project: ${title} (opens in a new tab)`}
              onClick={() =>
                trackEvent("Live Project Visited", { project: title })
              }
              className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-theme-dark underline underline-offset-4 hover:text-theme-deep ${focus}`}
            >
              View live project
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}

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
    <Section id="projects">
      <div ref={introRef}>
        <H2 className="text-left">Selected work</H2>
        <p className="mt-4 leading-7 text-slate-600">
          A selection of professional and personal projects exploring front-end
          architecture, intuitive interfaces and maintainable web applications.
        </p>
      </div>

      <ol className="mt-8 divide-y divide-slate-200 sm:mt-10">
        {caseStudies.map((project, index) => (
          <li
            key={project.slug}
            className="py-10 first:pt-0 last:pb-0 sm:py-14 lg:py-16"
          >
            <ProjectPreview project={project} reverse={index % 2 === 1} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
