import ExternalLink from "./UI/ExternalLink";
import { trackEvent } from "../utils/analytics";

const link =
  "font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark";
const labelStyle = "context";
const sectionNumber = (index) => String(index + 1).padStart(2, "0");

export function CaseStudyBackLink() {
  return (
    <a
      className={`inline-flex min-h-11 items-center text-theme-dark ${link}`}
      href="/#work"
    >
      <span aria-hidden="true" className="mr-2">
        ←
      </span>
      Back to selected work
    </a>
  );
}

export function StudyIntro({ study, children }) {
  return (
    <div className="study-intro">
      <p className="context">{study.context}</p>
      <h1>{study.title}</h1>
      <p>{children || study.summary}</p>
      <ul>
        {study.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {study.live && <CaseStudyProjectLinks {...study} />}
    </div>
  );
}

export function CaseStudySectionLabel({ sections, id, inverse = false }) {
  const index = sections.findIndex(([sectionId]) => sectionId === id);

  return (
    <p
      className={`mb-3 tracking-widest ${labelStyle} ${inverse ? "text-theme-soft!" : ""}`}
    >
      {sectionNumber(index)} / {sections[index][1]}
    </p>
  );
}

export function CaseStudyContents({ sections }) {
  return (
    <nav
      aria-label="On this page"
      className="mt-10 flex flex-wrap gap-x-5 gap-y-1 py-2"
    >
      {sections.map(([id, label], index) => (
        <a
          key={id}
          href={`#${id}`}
          className={`inline-flex min-h-11 items-center gap-1.5 text-sm ${link}`}
        >
          <span aria-hidden="true" className="font-serif">
            {sectionNumber(index)}
          </span>
          {label}
        </a>
      ))}
    </nav>
  );
}

function CaseStudyProjectLinks({ live, source, title }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <ExternalLink
        href={live}
        onClick={() => trackEvent("Live Project Visited", { project: title })}
      >
        View live project
      </ExternalLink>
      <ExternalLink href={source} className={`${link} text-theme-dark`}>
        View source
      </ExternalLink>
    </div>
  );
}

export function CaseStudyScreenshot({
  image,
  sizes,
  includeOriginal = false,
  ...props
}) {
  const base =
    image.previewBase ?? image.src.replace(/(?:-\d+)?\.(?:jpg|webp)$/, "");
  const sources = image.previewWidths.map(
    (width) => `${base}-${width}.webp ${width}w`,
  );
  if (includeOriginal && image.width > image.previewWidths.at(-1)) {
    sources.push(`${image.src} ${image.width}w`);
  }

  return (
    <img
      src={image.src}
      srcSet={sources.join(", ")}
      sizes={props.loading === "lazy" ? `auto, ${sizes}` : sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      {...props}
    />
  );
}

export function CaseStudyFacts({ facts }) {
  return (
    <dl className="grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {facts.map(([label, value]) => (
        <div key={label} className="px-3 py-4 sm:p-5">
          <dt className="text-sm text-slate-700">{label}</dt>
          <dd className="mt-1 text-lg font-bold text-slate-950 sm:text-xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
