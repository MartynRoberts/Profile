import { CaseStudyHeader } from "./CaseStudyHero";
import { CaseStudyScreenshot, CaseStudySectionLabel } from "./CaseStudyUI";
import GalleryViewer, { GalleryZoomIcon } from "./GalleryViewer";
import ProcessSteps from "./ProcessSteps";
import ExternalLink from "./UI/ExternalLink";
import { H2 } from "./UI/Header";
import Section from "./UI/Section";
import useActiveSection from "./useActiveSection";

const sections = [
  {
    id: "overview",
    link: "Overview",
    alias: "problem",
    title: "Faster to build, easier to keep up to date",
    paragraphs: [
      "I built this framework to give me a head start on each new website. I choose the pages the client needs and the framework automatically creates editable WordPress drafts from reusable layouts. That gives me more time to tailor the design and content to the client’s business.",
      "Clients can manage their contact details and opening hours in one place in WordPress. If they change their Saturday opening hours, for example, the new times appear on both the Contact page and the site footer. There’s no need to update each separately.",
      "I built a demo site for Merebank Civil Works, a fictional contractor in Salford, to show how this works in practice.",
    ],
  },
  {
    id: "architecture",
    link: "Architecture",
    alias: "starting-point",
    title: "What happens when a client wants a redesign?",
    paragraphs: [
      "I built a block theme for the page templates and styles, and a companion plugin to manage business details. That means I can replace the entire theme without asking the client to re-enter their details.",
    ],
  },
  {
    id: "site-generation",
    link: "Site generation",
    title: "A quick setup process lets me focus on customisation",
    paragraphs: [
      "Once I’ve agreed the site requirements with the client, I list the pages, brand colours and optional features in a JSON file.",
      "When I run the setup script, it checks those settings for issues such as poor colour contrast. It then matches each page in the list to a reusable layout I built with WordPress blocks and saves it as an editable draft.",
      "For example, the Services layout includes an introduction, three service cards and a contact banner. I replace the placeholder text with the client’s content before publishing. If I run the script again to add another page, it leaves existing edits intact.",
    ],
  },
  {
    id: "frontend",
    link: "Frontend",
    title: "Finding the right service",
    paragraphs: [
      "Merebank offers six services. A visitor looking for fencing or paving can jump straight to the relevant section from the index at the top of the page.",
      "On smaller screens, the links stack in the same reading order and the entire row becomes a tap target.",
    ],
    caption:
      "The same six services appear in a desktop grid and a single-column mobile list.",
  },
  {
    id: "block-editor",
    link: "Block editor",
    title: "Edit a service once",
    paragraphs: [
      "A service can appear on the homepage, in the services index and on its own page. Maintaining separate copies of that information would introduce unnecessary duplication and increase the risk of inconsistencies.",
      "I built a plugin for Merebank that draws those listings from the same published service records. In the block editor, a toolbar explains why the listing is read-only and links directly to the records behind it.",
    ],
    caption:
      "Editors can change the page introduction here or follow the toolbar link to update a service.",
  },
  {
    id: "dashboard",
    link: "Dashboard",
    label: "Client dashboard",
    title: "The website at a glance",
    paragraphs: [
      "I designed the WordPress dashboard around the questions a client might have when they sign in. How many people visited the site? Have enquiries changed? Is there anything that needs attention?",
    ],
    caption:
      "Merebank Civil Works dashboard showing sample analytics data. The figures illustrate the reporting interface.",
  },
  {
    id: "business-details",
    link: "Business details",
    alias: "editing-content",
    title: "One update across the site",
    paragraphs: [
      "Changing a phone number shouldn’t mean editing the footer and every page that displays it. The Business details screen gives clients one place to update their public contact information.",
      "I grouped related settings into tabs so someone changing their opening hours can go straight to the relevant fields.",
    ],
    caption:
      "The Business details screen gives editors access to the same settings on desktop and mobile.",
  },
  {
    id: "testing",
    link: "Testing",
    title: "Checking both sides of an edit",
    paragraphs: [
      "I wrote a Playwright test that signs in as an editor, updates the public phone number, changes Monday’s opening time, then copies Monday’s hours to weekdays. It opens the website in a separate visitor session.",
    ],
  },
  {
    id: "reflection",
    link: "Reflection",
    title: "Designing for the people who maintain it",
    paragraphs: [
      "I’ve built WordPress sites for small businesses before. Coming back to that work, I found myself thinking as much about what happens after handover as I did about the public website.",
      "A client might only sign in occasionally to change their opening hours or add a project. I wanted it to be clear where to start, even if they hadn’t used WordPress for a few months.",
    ],
  },
];

const navigation = sections.map(({ id, link }) => [id, link]);
const labels = sections.map(({ id, link, label }) => [id, label ?? link]);
const panel = "rounded-xl border border-slate-200 bg-white p-5 sm:p-6";
const grid = "mt-8 grid gap-5 md:grid-cols-2";
const stages = [
  ["Agree requirements", null, "brief"],
  ["Write JSON settings", null, "settings"],
  ["Validate settings", null, "validation"],
  ["Create WordPress drafts", null, "layers"],
];

const features = [
  [
    "Website insights",
    "An optional Website Insights plugin brings Google Analytics data into the dashboard. Clients can compare visitors, page views and tracked enquiries over the last 30 complete days with the previous 30.",
  ],
  [
    "Website health",
    "Status labels show whether the privacy notice is published, the enquiry form is configured and spam checks are in place.",
  ],
  [
    "Content shortcuts",
    "Clients can review drafts, edit the homepage, add a project or update business details from the dashboard.",
  ],
  [
    "Form activity",
    "Local counters show accepted submissions, blocked spam, rate-limited requests and email failures separately from analytics clicks.",
  ],
];

const icons = [
  "M3 18l6-7 4 3 8-10m-6 0h6v6",
  "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6",
  "M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h5",
  "M2 5h20v14H2z M2 5l10 8L22 5",
];

function DashboardFeatures() {
  return (
    <div className={grid}>
      {features.map(([title, copy], index) => (
        <div key={title} className={`${panel} flex gap-4`}>
          <svg
            aria-hidden="true"
            className="size-6 shrink-0 text-theme-dark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={icons[index]} />
          </svg>
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Screenshots({ media, openLightbox }) {
  const pair = media.length === 2;
  return (
    <div
      className={
        pair ? "grid items-start gap-4 sm:grid-cols-[3.2fr_1fr]" : undefined
      }
    >
      {media.map((image, index) => (
        <button
          key={image.src}
          type="button"
          aria-label={`Enlarge ${image.alt}`}
          aria-haspopup="dialog"
          onClick={(event) => openLightbox(event, index)}
          className={`group relative block w-full min-w-0 cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-slate-200 ${index ? "mx-auto max-w-[390px]" : ""}`}
        >
          <CaseStudyScreenshot
            image={image}
            includeOriginal
            sizes={
              pair
                ? index
                  ? "min(390px, 90vw)"
                  : "min(842px, 90vw)"
                : "min(1120px, 90vw)"
            }
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
          <GalleryZoomIcon className="absolute bottom-2 right-2" />
        </button>
      ))}
    </div>
  );
}

const checks = [
  ["Footer", "The footer link is labelled with the updated phone number."],
  [
    "Telephone link",
    <>
      The number in the link’s <code>tel:</code> destination matches the new
      number.
    </>,
  ],
  [
    "Opening hours",
    "The contact page and a service page show the new opening time.",
  ],
  [
    "Clean-up",
    "The test restores the original phone number and resets weekday opening hours using Monday’s original schedule.",
  ],
];

function Testing() {
  return (
    <>
      <table className="my-8 w-full table-fixed text-left text-sm sm:text-base">
        <thead className="text-theme-dark">
          <tr className="border-b border-slate-200">
            <th scope="col" className="w-2/5 py-3 pr-3 sm:w-1/3">
              Test step
            </th>
            <th scope="col" className="py-3">
              What the test checks
            </th>
          </tr>
        </thead>
        <tbody>
          {checks.map(([step, check]) => (
            <tr key={step} className="border-b border-slate-200 align-top">
              <th scope="row" className="py-3 pr-3 font-medium">
                {step}
              </th>
              <td className="py-3">{check}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        I check the link itself because a page can display the right number and
        still dial the wrong one.
      </p>
    </>
  );
}

function Architecture() {
  return (
    <div className={grid}>
      <div className={panel}>
        <h3>What changes with the theme?</h3>
        <p>
          The new theme controls the layout, typography and colours. I can also
          reuse the block theme on projects that don’t need the plugin. An automated
          check loads the homepage with just the theme installed.
        </p>
      </div>
      <div className={panel}>
        <h3>What carries over?</h3>
        <p>
          I can add the plugin’s business details block to the new layout wherever
          it’s needed. To verify that the data survives a redesign, an automated
          test switches to WordPress’s Twenty Twenty-Five theme and checks that
          the plugin can still retrieve the saved business name and email address.
        </p>
      </div>
    </div>
  );
}

export default function WordPressCaseStudy({ study, children }) {
  const activeSection = useActiveSection(sections);
  return (
    <article>
      <CaseStudyHeader
        study={study}
        sections={navigation}
        activeSection={activeSection}
      />
      {sections.map(({ id, alias, title, paragraphs, caption }) => (
        <Section
          key={id}
          id={id}
          className="relative border-t border-slate-200"
        >
          {alias && <span id={alias} className="absolute top-0 scroll-mt-8" />}
          <div
            className={
              id === "reflection"
                ? "rounded-xl bg-white p-5 md:p-10"
                : undefined
            }
          >
            <CaseStudySectionLabel sections={labels} id={id} />
            <H2 className="mb-6 text-left! text-black!">{title}</H2>
            {paragraphs.map((text) => (
              <p key={text} className="mt-4">
                {text}
              </p>
            ))}
            {id === "overview" && (
              <div className={`${panel} mt-8 space-y-3`}>
                <h3>Explore the working demo</h3>
                <p>
                  Choose ‘Try WordPress’ to edit a service or change the opening
                  hours, then switch to the public site to see your changes.
                </p>
                <p>
                  Your copy of the site lasts 30 minutes. Reloading starts a
                  fresh session.
                </p>
                <ExternalLink href={study.live} className="inline-block">
                  Launch demo
                </ExternalLink>
              </div>
            )}
            {id === "architecture" && <Architecture />}
            {id === "site-generation" && (
              <div className="mt-8 rounded-xl bg-white p-5 sm:p-6">
                <ProcessSteps stages={stages} wide />
              </div>
            )}
            {caption && (
              <figure className="mt-8">
                <GalleryViewer
                  media={study.images[id]}
                  title={study.title}
                  preview={Screenshots}
                  allowZoom
                />
                <figcaption className="mt-3 text-base">{caption}</figcaption>
              </figure>
            )}
            {id === "dashboard" && <DashboardFeatures />}
            {id === "testing" && <Testing />}
          </div>
        </Section>
      ))}
      {children}
    </article>
  );
}
