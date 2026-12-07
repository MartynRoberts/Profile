import TechnologyTags from "./UI/TechnologyTags";
import TransferPerformanceChart from "./TransferPerformanceChart";
import {
  CaseStudyBackLink,
  CaseStudyContents,
  CaseStudyEyebrow,
  CaseStudyFacts,
  CaseStudyProjectLinks,
  CaseStudyScreenshot,
  CaseStudySectionLabel,
} from "./CaseStudyUI";
import GalleryViewer, { GalleryZoomIcon } from "./GalleryViewer";
import { H1, H2 } from "./UI/Header";
import Section from "./UI/Section";

const split = "grid items-center gap-6 md:grid-cols-2 lg:gap-10";
const rule = "border-t border-slate-200";
const heading = "mb-4 text-black! text-left!";
const panel = "min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-6";
const darkPanel = "min-w-0 rounded-xl bg-theme-deep p-5 text-theme-soft sm:p-6";
const figureCaption = "mb-4 font-serif text-sm font-semibold text-theme-soft";
const node =
  "min-w-0 rounded-lg border border-theme-soft/25 bg-theme-soft/8 p-4";

const sections = [
  ["data-architecture", "Data architecture"],
  ["domain-modelling", "Domain modelling"],
  ["responsive-ui", "Responsive UI"],
  ["accessibility", "Theme and accessibility"],
  ["performance", "Performance"],
  ["quality", "Quality and limitations"],
];

const qualityChecks = [
  [
    "Business rules",
    "Jest checks how the app formats transfer fees, handles missing valuations, works out seasons, and calculates player statistics. Tests that depend on the date use a fixed clock so they give repeatable results.",
  ],
  [
    "Components and interaction",
    "React Testing Library checks what users see and interact with. Examples include table headings, labels on mobile, search, menus, and where keyboard focus lands.",
  ],
  [
    "Pages and data access",
    "Page tests use sample data in place of a live database. They check that each page shows the right information, such as keeping future transfers (like the end of a loan) out of the latest transfers list.",
  ],
];

const pipelineStages = [
  ["Transfermarkt", "API", "database"],
  ["Staged", "imports", "layers"],
  ["PostgreSQL /", "Prisma", "database"],
  ["Next.js", "dashboard", "window"],
];

const pipelineIcons = {
  database:
    "M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  layers:
    "m12 2 10 5-10 5L2 7l10-5Zm-6 7-4 3 10 5 10-5-4-3M6 14l-4 3 10 5 10-5-4-3",
  window:
    "M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 5h20",
};

function DataPipeline() {
  return (
    <figure className={darkPanel}>
      <figcaption className={`${figureCaption} uppercase tracking-wide`}>
        Data pipeline
      </figcaption>
      <ol role="list" className="grid gap-6 xl:grid-cols-4">
        {pipelineStages.map(([title, detail, icon], index) => (
          <li
            key={title}
            className="relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-theme-soft/25 bg-theme-soft/8 px-1.5 py-3 text-center"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={pipelineIcons[icon]} />
            </svg>
            <span className="text-sm leading-5 xl:text-xs">
              <span className="block text-white">{title}</span>
              {detail}
            </span>
            {index < pipelineStages.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="absolute left-1/2 top-full mt-1 size-4 -translate-x-1/2 rotate-90 xl:left-full xl:top-1/2 xl:ml-1 xl:mt-0 xl:translate-x-0 xl:-translate-y-1/2 xl:rotate-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h17m-6-6 6 6-6 6" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function DashboardGallery({ media, openLightbox }) {
  return (
    // Size the columns by the screenshots' aspect ratios so their heights match.
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.462085fr)]">
      {media.map((image, index) => (
        <figure
          key={image.src}
          className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200"
        >
          <button
            type="button"
            aria-label={`Enlarge ${image.alt}`}
            aria-haspopup="dialog"
            onClick={(event) => openLightbox(event, index)}
            className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-theme-dark"
          >
            <CaseStudyScreenshot
              image={image}
              sizes={
                index === 0
                  ? "(min-width: 1152px) 844px, (min-width: 640px) calc(77.6vw - 50px), calc(100vw - 48px)"
                  : "(min-width: 1152px) 244px, (min-width: 640px) calc(22.4vw - 14px), calc(100vw - 48px)"
              }
              alt=""
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
            <GalleryZoomIcon className="absolute right-2 top-2" />
          </button>
          <figcaption className="flex-1 border-t border-slate-200 bg-theme-soft px-3 py-2 text-sm font-semibold text-theme-dark">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function TransferDashboardCaseStudy({ study, children }) {
  const [desktop, mobile] = study.images;

  return (
    <article className="text-slate-600">
      <header className="px-6 pt-8 sm:pt-12">
        <CaseStudyBackLink />
        <div className={`mt-10 pb-10 sm:mt-14 sm:pb-14 ${split}`}>
          <div className="min-w-0">
            <CaseStudyEyebrow>{study.scope}</CaseStudyEyebrow>
            <H1 className="text-slate-900">
              Football data.
              <br />
              <span className="text-theme">Meaningful insights.</span>
            </H1>
            <p className="mt-4 font-serif text-xl font-semibold text-slate-900">
              {study.title}
            </p>
            <p className="mt-3 max-w-prose text-lg leading-relaxed text-slate-700">
              {study.summary}
            </p>
            <TechnologyTags stack={study.stack} />
            <CaseStudyProjectLinks live={study.live} source={study.source} />
          </div>
          <div aria-hidden="true" className="relative min-w-0 pb-[7%] pr-[15%]">
            <CaseStudyScreenshot
              image={desktop}
              sizes="(min-width: 1152px) 452px, (min-width: 1024px) calc(42.5vw - 38px), (min-width: 768px) calc(42.5vw - 31px), calc(85vw - 41px)"
              alt=""
              fetchPriority="high"
              className="h-auto w-full rounded-xl border border-slate-200 shadow-md"
            />
            <CaseStudyScreenshot
              image={mobile}
              sizes="(min-width: 1152px) 138px, (min-width: 1024px) calc(13vw - 12px), (min-width: 768px) calc(13vw - 10px), calc(26vw - 13px)"
              alt=""
              fetchPriority="low"
              className="absolute right-0 bottom-0 h-auto w-[26%] rounded-xl border border-slate-200 shadow-md"
            />
          </div>
        </div>
        <CaseStudyFacts
          facts={[
            ["Scope", "Five European leagues"],
            ["Data pipeline", "Staged data imports"],
            ["Analysis", "Fee versus valuation"],
          ]}
        />
        <CaseStudyContents sections={sections} />
      </header>

      <Section id="data-architecture" className={rule}>
        <div className={split}>
          <div>
            <CaseStudySectionLabel sections={sections} id="data-architecture" />
            <H2 className={heading}>From source data to structured insights</H2>
            <p className="leading-7">
              I built the dashboard to make a subject I care about, football
              analytics, easier to explore. The import starts with leagues,
              clubs and squads, then enriches player records with transfers,
              market values, injuries and statistics. Derived metrics run after
              their inputs are in place. Prisma upserts and season-specific sync
              markers let selected stages run again without a full refresh.
            </p>
          </div>
          <DataPipeline />
        </div>
      </Section>

      <Section id="domain-modelling" className={rule}>
        <div className={split}>
          <div>
            <CaseStudySectionLabel sections={sections} id="domain-modelling" />
            <H2 className={heading}>Two season timelines</H2>
            <p className="leading-7">
              Summer transfers can belong to the incoming season while playing
              statistics will still refer to the previous season. The dashboard
              tracks transfer and playing seasons separately, so new deals can
              appear before the playing-season data switches over.
            </p>
          </div>
          <figure className={darkPanel}>
            <figcaption className={figureCaption}>
              Summer 2026 transfer window example
            </figcaption>
            <dl className="grid gap-2 sm:grid-cols-2">
              <div className={node}>
                <dt className="font-semibold text-white">Transfer season</dt>
                <dd className="mt-1 font-serif text-lg text-theme-soft">
                  2026/27
                </dd>
                <dd className="mt-1 text-sm">Moves for the incoming season</dd>
              </div>
              <div className={node}>
                <dt className="font-semibold text-white">Playing season</dt>
                <dd className="mt-1 font-serif text-lg text-theme-soft">
                  2025/26
                </dd>
                <dd className="mt-1 text-sm">
                  Statistics before the season switch
                </dd>
              </div>
            </dl>
          </figure>
        </div>
      </Section>

      <Section id="responsive-ui" className={rule}>
        <CaseStudySectionLabel sections={sections} id="responsive-ui" />
        <H2 className={heading}>One dataset, two presentation modes</H2>
        <p className="mb-6 leading-7">
          On desktop, aligned columns make it easy to compare fees and
          valuations across transfers. On smaller screens this is not a feasible
          approach so the same table rows become cards with visible field
          labels. The markup keeps its table headers and links to players and
          clubs.
        </p>
        <GalleryViewer
          media={study.images}
          title="Transfer Dashboard screenshots"
          preview={DashboardGallery}
        />
      </Section>

      <Section id="accessibility" className={rule}>
        <CaseStudySectionLabel sections={sections} id="accessibility" />
        <H2 className={heading}>Light and dark themes, accessible controls</H2>
        <div className={`${split} md:items-stretch`}>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">
              System preference and manual control
            </h3>
            <p className="leading-7">
              The dashboard follows the device’s colour scheme by default. The
              theme toggle lets users choose light or dark, stores their choice
              in a cookie, and restores it on the next visit. CSS custom
              properties apply the selected palette across the dashboard. The
              toggle exposes its state through <code>aria-pressed</code>.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {[
                ["light", "Light mode", "Moon icon for switching to dark mode"],
                ["dark", "Dark mode", "Sun icon for switching to light mode"],
              ].map(([theme, caption, alt]) => (
                <figure key={theme} className="text-center">
                  <img
                    src={`/projects/transfer-dashboard/theme-toggle-${theme}.png`}
                    alt={alt}
                    width={68}
                    height={68}
                    loading="lazy"
                    className="mx-auto rounded-lg border border-slate-200"
                  />
                  <figcaption className="mt-1 text-sm text-slate-700">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">Semantic HTML and ARIA</h3>
            <p className="leading-7">
              A skip link leads to the main content. Transfer tables retain
              scoped headers on small screens, and the duplicate visual card
              labels are hidden from assistive technology. The menu exposes its
              expanded state with <code>aria-expanded</code>, and section
              navigation uses <code>aria-current</code> to identify the active
              section.
            </p>
          </div>
        </div>
      </Section>

      <Section id="performance" className={rule}>
        <CaseStudySectionLabel sections={sections} id="performance" />
        <H2 className={heading}>Keeping data-heavy pages responsive</H2>
        <p className="mb-6 leading-7">
          The homepage, leagues index and alphabetical player routes use
          60-second revalidation. Club and player detail pages let the browser
          skip rendering selected offscreen sections until they approach the
          viewport, while reserving space for their content.
        </p>
        <TransferPerformanceChart live={study.live} />
      </Section>

      <Section id="quality" className={rule}>
        <CaseStudySectionLabel sections={sections} id="quality" />
        <H2 className={heading}>Testing the rules and the interface</H2>
        <p className="mb-5 leading-7">
          100 automated tests across 27 test files.
        </p>
        <ul className="grid gap-4 md:grid-cols-3">
          {qualityChecks.map(([title, description]) => (
            <li key={title} className={panel}>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="leading-7">{description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">
              Automated accessibility checks
            </h3>
            <p className="leading-7">
              Selected views use jest-axe to catch common accessibility issues.
              Other checks verify that controls have clear names, announce their
              state, and sit within recognisable page regions.
            </p>
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-lg font-bold">
              Browser and screen-reader review
            </h3>
            <p className="leading-7">
              For manual review, axe DevTools can scan pages in both themes.
              NVDA and keyboard navigation can help check what the menus
              announce, where focus moves, and how transfer tables are read.
            </p>
          </div>
        </div>
      </Section>
      <div className="px-6 pb-8">{children}</div>
    </article>
  );
}
