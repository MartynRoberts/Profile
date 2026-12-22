import ProcessSteps from "./ProcessSteps";
import { CaseStudyHeader } from "./CaseStudyHero";
import TransferPerformanceChart from "./TransferPerformanceChart";
import { CaseStudyScreenshot, CaseStudySectionLabel } from "./CaseStudyUI";
import GalleryViewer, { GalleryZoomIcon } from "./GalleryViewer";
import { H2 } from "./UI/Header";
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
    "Jest tests cover transfer fee formatting, missing valuations, season calculations and player statistics. Date-dependent tests use a fixed clock to ensure repeatable results.",
  ],
  [
    "Components and interaction",
    "React Testing Library verifies component behaviour from the user's perspective, including table headings, responsive labels, search functionality, menu interactions and keyboard focus.",
  ],
  [
    "Pages and data access",
    "Page-level tests use sample data in place of a live database to verify search results and league information. Separate tests check that future transfers are excluded from the latest transfers and that scheduled moves are reflected correctly in current squads.",
  ],
];

const pipelineStages = [
  ["Transfermarkt", "API", "database"],
  ["Staged", "imports", "layers"],
  ["PostgreSQL /", "Prisma", "database"],
  ["Next.js", "dashboard", "window"],
];

function DataPipeline() {
  return (
    <figure className={darkPanel}>
      <figcaption className={`${figureCaption} uppercase tracking-wide`}>
        Data pipeline
      </figcaption>
      <ProcessSteps stages={pipelineStages} />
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
                  ? "(min-width: 48rem) min(857px, calc(68.9vw - 12px)), (min-width: 40rem) calc(77.6vw - 50px), calc(100vw - 48px)"
                  : "(min-width: 48rem) min(248px, calc(19.9vw - 4px)), (min-width: 40rem) calc(22.4vw - 14px), calc(100vw - 48px)"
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
  return (
    <article className="text-slate-600">
      <CaseStudyHeader study={study} sections={sections} />

      <Section id="data-architecture" className={rule}>
        <div className={split}>
          <div>
            <CaseStudySectionLabel sections={sections} id="data-architecture" />
            <H2 className={heading}>From source data to structured insights</H2>
            <p className="leading-7">
              A staged import pipeline establishes leagues, clubs and squad data
              before enriching player records with transfers, market valuations,
              injuries and statistics.
            </p>

            <p className="mt-4 leading-7">
              Derived metrics are calculated once their dependencies are
              available. Prisma upserts and season-specific synchronisation
              markers allow individual stages to be rerun without requiring a
              full data refresh.
            </p>
          </div>
          <DataPipeline />
        </div>
      </Section>

      <Section id="domain-modelling" className={rule}>
        <div className={split}>
          <div>
            <CaseStudySectionLabel sections={sections} id="domain-modelling" />
            <H2 className={heading}>
              Separating transfers from playing seasons
            </H2>
            <p className="leading-7">
              Summer transfers can belong to the upcoming season while player
              performance statistics still relate to the previous one. The
              dashboard tracks transfer and playing seasons separately, so new
              deals can appear before the playing-season data switches over.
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
                  Use last season's stats until the new season fixtures begin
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
          Desktop tables use columns to make transfer fees and player valuations
          easy to compare. On smaller screens, the same table rows are presented
          as individual cards with visible field labels, preserving the
          underlying semantic HTML structure, table headers and links to players
          and clubs.
        </p>
        <GalleryViewer
          media={study.images}
          title="Transfer Dashboard screenshots"
          preview={DashboardGallery}
        />
      </Section>

      <Section id="accessibility" className={rule}>
        <CaseStudySectionLabel sections={sections} id="accessibility" />
        <H2 className={heading}>Theming and accessibility</H2>
        <div className={`${split} md:items-stretch`}>
          <div className={panel}>
            <h3>System preference and manual control</h3>
            <p className="leading-7">
              The dashboard respects the device's colour scheme by default.
              Users can override this preference using a theme toggle, with
              their selection stored in a cookie and restored on subsequent
              visits. CSS custom properties apply the selected colour palette
              consistently across the application, while{" "}
              <code>aria-pressed</code> communicates the toggle's state.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {[
                ["light", "Light mode", "Moon icon for switching to dark mode"],
                ["dark", "Dark mode", "Sun icon for switching to light mode"],
              ].map(([theme, caption, alt]) => (
                <figure key={theme} className="text-center">
                  <img
                    src={`/projects/transfer-dashboard/theme-toggle-${theme}-68.webp`}
                    srcSet={`/projects/transfer-dashboard/theme-toggle-${theme}-136.webp 2x`}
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
            <h3>Semantic HTML and ARIA</h3>
            <p className="leading-7">
              A skip link provides direct access to the main content. Responsive
              tables retain their semantic column headers, with duplicate visual
              labels hidden from assistive technologies. Navigation controls
              communicate their expanded state through{" "}
              <code>aria-expanded</code>, while <code>aria-current</code>{" "}
              identifies the active section.
            </p>
          </div>
        </div>
      </Section>

      <Section id="performance" className={rule}>
        <CaseStudySectionLabel sections={sections} id="performance" />
        <H2 className={heading}>Keeping data-heavy pages responsive</H2>
        <p className="mb-6 leading-7">
          The homepage, league index and alphabetical player listings use
          60-second revalidation to balance data freshness with caching
          efficiency. Club and player detail pages defer rendering selected
          off-screen sections until they approach the viewport, reserving layout
          space to minimise unexpected content shifts.
        </p>
        <TransferPerformanceChart live={study.live} />
      </Section>

      <Section id="quality" className={rule}>
        <CaseStudySectionLabel sections={sections} id="quality" />
        <H2 className={heading}>Automated testing and quality assurance</H2>
        <p className="mb-5 leading-7">
          The application includes over 100 automated tests across 27 test
          files, covering business logic, component behaviour, data access and
          accessibility.
        </p>
        <ul className="grid gap-4 md:grid-cols-3">
          {qualityChecks.map(([title, description]) => (
            <li key={title} className={panel}>
              <h3>{title}</h3>
              <p className="leading-7">{description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
          <div className={panel}>
            <h3>Automated accessibility checks</h3>
            <p className="leading-7">
              Selected views use jest-axe to identify common accessibility
              issues. Additional tests verify accessible names, control states
              and semantic page landmarks.
            </p>
          </div>
          <div className={panel}>
            <h3>Manual accessibility testing</h3>
            <p className="leading-7">
              Manual testing can supplement automated checks through browser
              accessibility tools, keyboard navigation and NVDA screen-reader
              testing across both colour schemes.
            </p>
          </div>
        </div>
      </Section>
      {children}
    </article>
  );
}
