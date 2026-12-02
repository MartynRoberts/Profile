import { caseStudies, caseStudyAction } from "../data/caseStudies";

import MasterSiteCaseStudy from "./MasterSiteCaseStudy";
import { H1, H2 } from "./UI/Header";

const textLink =
  "rounded-sm font-semibold text-theme-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark";

function ProjectImage({ image, eager }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full"
      />
      <figcaption className="px-4 py-3 text-sm text-slate-700">
        {image.href ? (
          <a href={image.href} className={textLink}>
            {image.caption}
          </a>
        ) : (
          image.caption
        )}
        <a href={image.src} className={`mt-2 block w-fit ${textLink}`}>
          Full-size image<span className="sr-only"> — {image.caption}</span>
        </a>
      </figcaption>
    </figure>
  );
}

function CaseStudyNavigation({ study }) {
  return (
    <nav
      aria-label="Case studies"
      className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6"
    >
      <a className={textLink} href="/#projects">
        Back to projects
      </a>
      {caseStudies
        .filter((other) => other !== study)
        .map((other) => (
          <a key={other.slug} className={textLink} href={other.path}>
            {other.title}
          </a>
        ))}
    </nav>
  );
}

export default function CaseStudy({ study }) {
  if (study.slug === "master-site") {
    return (
      <MasterSiteCaseStudy study={study}>
        <CaseStudyNavigation study={study} />
      </MasterSiteCaseStudy>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-8 max-w-3xl">
        <a className={textLink} href="/#projects">
          ← Back to projects
        </a>
        <H1 className="mt-6 text-slate-900">{study.title}</H1>
        <p className="mt-4 text-xl leading-relaxed text-slate-700">
          {study.summary}
        </p>
        <p className="mt-4 text-sm font-semibold text-slate-700">
          {study.scope}
        </p>
        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
          {study.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-slate-300 px-3 py-1 text-sm"
            >
              {technology}
            </li>
          ))}
        </ul>
        {study.live && (
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a href={study.live} className={caseStudyAction}>
              View live project
            </a>
            <a href={study.source} className={textLink}>
              View source
            </a>
          </div>
        )}
      </header>

      <div
        className={
          study.images.length === 2
            ? "grid items-start gap-4 sm:grid-cols-[3fr_1fr]"
            : ""
        }
      >
        {study.images.map((image, index) => (
          <ProjectImage key={image.src} image={image} eager={index === 0} />
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        {study.sections.map(([title, ...paragraphs], index) => (
          <section key={title}>
            <H2 className="mb-4">{title}</H2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-4 leading-7 text-slate-700">
                {paragraph}
              </p>
            ))}
            {index === (study.slug === "ministore" ? 2 : 1) && (
              <figure className="rounded-xl bg-theme-deep p-4 text-theme-soft">
                <figcaption className="mb-3 text-sm font-semibold text-white">
                  {study.slug === "ministore"
                    ? "Checkout flow"
                    : "How the pieces fit together"}
                </figcaption>
                <ol className="grid list-decimal gap-2 pl-6 text-sm sm:flex sm:flex-wrap sm:gap-x-8">
                  {study.flow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </figure>
            )}
          </section>
        ))}
      </div>

      <CaseStudyNavigation study={study} />
    </article>
  );
}
