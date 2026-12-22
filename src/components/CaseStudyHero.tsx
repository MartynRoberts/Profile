import { CaseStudyBackLink, CaseStudyContents, CaseStudyScreenshot } from "./CaseStudyUI";
import { ProjectSummary, type ProjectSummaryProps } from "./ProjectSummary";
import ExternalLink from "./UI/ExternalLink";
import { trackEvent } from "../utils/analytics";

interface StudyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

type Screenshot = StudyImage & { previewWidths: readonly number[] };

export type CaseStudyMediaProps =
  | { variant: "illustration"; image: StudyImage }
  | { variant: "browser"; desktop: Screenshot }
  | { variant: "responsive"; desktop: Screenshot; mobile: Screenshot; mobileAlt?: string };

interface HeroProject {
  context: string;
  title: string;
  description: string;
  stack: readonly string[];
  live?: string;
  liveLabel?: string;
  source?: string;
  media: CaseStudyMediaProps;
}

export function CaseStudyMedia(media: CaseStudyMediaProps) {
  return (
    <figure className={`case-study-media case-study-media--${media.variant}`}>
      {media.variant === "illustration" ? (
        <img {...media.image} fetchPriority="high" />
      ) : (
        <CaseStudyScreenshot
          className="case-study-media__desktop"
          image={media.desktop}
          sizes={media.variant === "responsive"
            ? "(min-width: 900px) min(456px, 38vw), min(544px, 80vw)"
            : "(min-width: 900px) min(536px, 45vw), min(640px, 94vw)"}
          fetchPriority="high"
        />
      )}
      {media.variant === "responsive" && (
        <CaseStudyScreenshot
          className="case-study-media__mobile"
          image={media.mobile}
          sizes="(min-width: 900px) min(140px, 12vw), min(167px, 25vw)"
          includeOriginal
          alt={media.mobileAlt ?? ""}
        />
      )}
    </figure>
  );
}

export function CaseStudyHero({ study }: { study: HeroProject }) {
  const { context, title, description, stack, live, source, media } = study;
  return (
    <div className="case-study-hero">
      <div className="case-study-hero__content">
        <div>
          <p className="context">{context}</p>
          <h1>{title}</h1>
        </div>
        <p className="case-study-hero__description">{description}</p>
        <ul role="list">
          {stack.map(item => <li key={item}>{item}</li>)}
        </ul>
        {(live || source) && (
          <div className="case-study-hero__links">
            {live && (
              <ExternalLink
                href={live}
                onClick={() => trackEvent("Live Project Visited", { project: title })}
              >
                {study.liveLabel ?? "View live project"}
              </ExternalLink>
            )}
            {source && <ExternalLink href={source}>View source</ExternalLink>}
          </div>
        )}
      </div>
      <CaseStudyMedia {...media} />
    </div>
  );
}

interface HeaderProps {
  activeSection?: string;
  study: HeroProject & { summaryItems: ProjectSummaryProps["items"] };
  sections: readonly (readonly [string, string])[];
}

export function CaseStudyHeader({ study, sections, activeSection }: HeaderProps) {
  return (
    <header className="case-study-header">
      <CaseStudyBackLink />
      <CaseStudyHero study={study} />
      <ProjectSummary items={study.summaryItems} />
      <CaseStudyContents sections={sections} activeSection={activeSection} />
    </header>
  );
}
