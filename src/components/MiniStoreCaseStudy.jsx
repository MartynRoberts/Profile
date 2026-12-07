import {
  CaseStudyBackLink,
  CaseStudyContents,
  CaseStudyEyebrow,
  CaseStudyProjectLinks,
  CaseStudyScreenshot,
  CaseStudySectionLabel,
} from "./CaseStudyUI";
import { H1, H2 } from "./UI/Header";
import Section from "./UI/Section";

const sections = [
  ["overview", "Overview"],
  ["features", "Feature highlights"],
  ["architecture", "Architecture at a glance"],
  ["decisions", "Key front-end decisions"],
  ["front-end-value", "Developer value"],
];

const panel = "min-w-0 rounded-xl border border-slate-200 bg-white p-4";
const rule = "border-t border-slate-200";
const heading = "mb-4 text-black! text-left!";

const icons = {
  search: "M21 21l-4.4-4.4m2.4-5.6a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  basket: "M2 4h3l3 12h11l3-9H6m4 13h.01M18 20h.01",
  screen: "M3 4h18v12H3zM12 16v4m-5 0h10",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16",
  image: "M3 4h18v16H3zM4 17l5-5 3 3 3-4 5 6M8 8h.01",
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8Z",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  data: "M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  test: "M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8",
  access: "M12 4h.01M4 8l8 2 8-2m-8 2v5m0 0-4 6m4-6 4 6",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7l1-8Z",
};

const goals = [
  [
    "search",
    "Product discovery",
    "Help shoppers find the right products quickly with search and filters.",
  ],
  [
    "basket",
    "Basket and checkout",
    "Make the path from product to order clear, with stock and price checks.",
  ],
  [
    "screen",
    "Responsive experience",
    "Keep the experience usable across desktop, tablet and mobile.",
  ],
  [
    "code",
    "Realistic constraints",
    "Work with an external product feed, persistence and code that can be maintained.",
  ],
];

const features = [
  [
    "Responsive and accessible UI",
    "Responsive layouts that work across desktop, tablet and mobile, with keyboard-friendly controls and clear, semantic markup.",
    "lg:col-span-4",
    {
      name: "responsive",
      alt: "MiniStore’s mobile shirts catalogue with search, category and sorting controls",
      width: 371,
      height: 664,
    },
  ],
  [
    "Product pages and variants",
    "Detailed product pages with images, variants such as clothing sizes, and server-backed stock availability.",
    "lg:col-span-4",
    {
      name: "product",
      alt: "MiniStore product gallery showing a red check shirt and four photo thumbnails",
      width: 611,
      height: 523,
    },
  ],
  [
    "Basket and checkout",
    "A persistent basket with server-calculated totals, delivery and validation for stock and price changes.",
    "lg:col-span-4",
    {
      name: "basket",
      alt: "MiniStore basket drawer with a watch, quantity controls, subtotal and Checkout button",
      width: 502,
      height: 534,
    },
  ],
];

const architecture = [
  [
    "UI layer",
    [
      ["Next.js / React", "Catalogue, product, checkout and admin pages"],
      ["Reusable components", "Product cards, controls and forms"],
      ["Responsive layouts", "Desktop, tablet and mobile"],
    ],
  ],
  [
    "State strategy",
    [
      ["URL state", "Filters, search and sorting (shareable and persistent)"],
      ["Local UI state", "Selections and temporary UI (e.g. variants, forms)"],
      [
        "Server-driven totals",
        "Stock, pricing and checkout totals from the server",
      ],
    ],
  ],
  [
    "Application layer",
    [
      ["Catalogue service", "Search, filter and paginate products"],
      ["Basket service", "Add, update and remove items"],
      [
        "Checkout service",
        "Create and track simulated orders with validated data",
      ],
    ],
  ],
  [
    "Data layer",
    [
      [
        "Normalised product data",
        "Consistent shape for catalogue and variants",
      ],
      ["API adapter", "Typed access to product data with error handling"],
      [
        "Persistence",
        "PostgreSQL / SQLite for shopping sessions, stock and orders",
      ],
    ],
  ],
  [
    "Delivery / quality",
    [
      ["Vercel deployment", "Production build and hosting"],
      ["GitHub Actions", "Automated checks and tests on pushes to main"],
      [
        "Jest and React Testing Library",
        "Unit and integration tests for key user flows",
      ],
      [
        "Storybook and Playwright",
        "Component examples and browser-based interaction tests in Chromium",
      ],
    ],
  ],
];

const decisions = [
  [
    "Shareable URL state",
    [
      "Keep search, filters and sort in the URL.",
      "Results can be bookmarked or shared.",
      "Improves navigation and user trust.",
    ],
  ],
  [
    "Optimistic interactions",
    [
      "Instant UI updates for actions like favourites.",
      "Save in the background and handle errors gracefully.",
      "Keeps the experience fast and responsive.",
    ],
  ],
  [
    "Responsive patterns",
    [
      "Mobile-first, flexible layouts that scale from mobile to desktop.",
      "Consistent interactions and spacing across breakpoints.",
      "Key flows such as browsing, product selection and checkout work across screen sizes.",
    ],
  ],
  [
    "Reusable component design",
    [
      "A small, composable library of product cards, filters, inputs and modals.",
      "Consistent, maintainable and easy to extend.",
      "Keeps the UI cohesive and reduces duplication.",
    ],
  ],
  [
    "Accessibility and testing",
    [
      "Semantic HTML, visible focus and keyboard support.",
      "Automated tests with Jest and React Testing Library.",
      "Confidence to refactor and extend the app.",
    ],
  ],
];

const skills = [
  "Component architecture",
  "State management",
  "Accessible UI",
  "Responsive design",
  "API integration",
  "Testing and maintainability",
];

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6 shrink-0 text-theme-dark"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Cards({ items, className }) {
  return (
    <ul role="list" className={`grid gap-3 ${className}`}>
      {items.map(([icon, title, description]) => (
        <li key={title} className={panel}>
          <div className="mb-2 flex items-start gap-2">
            <Icon name={icon} />
            <h3 className="font-bold text-slate-900">{title}</h3>
          </div>
          <p className="text-sm leading-6">{description}</p>
        </li>
      ))}
    </ul>
  );
}

function BrowserBar() {
  return (
    <div
      aria-hidden="true"
      className="flex gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2"
    >
      <span className="size-2 rounded-full bg-red-400" />
      <span className="size-2 rounded-full bg-amber-400" />
      <span className="size-2 rounded-full bg-emerald-400" />
    </div>
  );
}

export default function MiniStoreCaseStudy({ study, children }) {
  const [catalogue] = study.images;

  return (
    <article className="text-slate-600">
      <header className="px-6 pt-8 sm:pt-12">
        <CaseStudyBackLink />
        <div className="mt-8 grid items-center gap-8 pb-10 md:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <CaseStudyEyebrow>
              Personal project / Ecommerce / Front-end case study
            </CaseStudyEyebrow>
            <H1 className="break-words text-slate-900 sm:text-4xl! lg:text-5xl!">
              Custom built ecommerce.{" "}
              <span className="text-theme-dark">Ministore</span>
            </H1>
            <p className="mt-4 max-w-prose leading-7 text-slate-700">
              MiniStore is a responsive ecommerce demo built to explore product
              discovery, basket behaviour, checkout and real-world front-end
              architecture decisions.
            </p>
            <CaseStudyProjectLinks live={study.live} source={study.source} />
          </div>
          <figure className="min-w-0 overflow-hidden rounded-xl border border-slate-200 shadow-lg">
            <BrowserBar />
            <CaseStudyScreenshot
              image={catalogue}
              sizes="(min-width: 1152px) 526px, (min-width: 1024px) calc(50vw - 50px), (min-width: 768px) calc(50vw - 42px), calc(100vw - 50px)"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        </div>
        <dl className="grid gap-x-5 gap-y-4 border-y border-slate-200 py-5 sm:grid-cols-1 lg:grid-cols-3">
          {[
            [
              "Stack",
              "Next.js, React, TypeScript, Tailwind CSS, PostgreSQL and SQLite",
              "layers",
            ],
            [
              "Focus",
              "Search UX, responsive UI, architecture, accessibility and testing",
              "search",
            ],
            [
              "Highlights",
              "Shareable filters, optimistic favourites, server-calculated checkout and reusable components",
              "heart",
            ],
          ].map(([label, value, icon]) => (
            <div key={label}>
              <dt className="flex items-center gap-2 font-serif text-xs font-semibold uppercase tracking-wide text-theme-dark">
                <Icon name={icon} />
                {label}
              </dt>
              <dd className="mt-1 pl-8 text-sm leading-6 text-slate-800">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <CaseStudyContents sections={sections} />
      </header>

      <Section id="overview" className={rule}>
        <CaseStudySectionLabel sections={sections} id="overview" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <H2 className={heading}>Why I created MiniStore</H2>
            <p className="leading-7">
              I wanted to apply my ecommerce experience to a complete shopping
              journey. That meant helping shoppers discover products, understand
              what they were buying, and have trust in a clear and intuitive
              purchase experience.
            </p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-slate-900">Project goals</p>
            <Cards items={goals} className="sm:grid-cols-2" />
          </div>
        </div>
      </Section>

      <Section id="features" className={rule}>
        <CaseStudySectionLabel sections={sections} id="features" />
        <H2 className={heading}>Key features and front-end work</H2>
        <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {features.map(([title, description, style, screenshot]) => (
            <li
              key={title}
              className={`flex min-w-0 flex-col rounded-xl border border-slate-200 p-5 sm:p-6 ${style}`}
            >
              <h3 className="font-serif text-xl font-medium leading-tight text-slate-900">
                {title}
              </h3>
              <span
                aria-hidden="true"
                className="my-3 block h-0.5 w-7 bg-theme-dark"
              />
              <p className="text-sm leading-6">{description}</p>
              {screenshot && (
                <div className="@container mt-auto pt-4">
                  <img
                    src={`/projects/ministore/section-2-${screenshot.name}.webp`}
                    alt={screenshot.alt}
                    width={screenshot.width}
                    height={screenshot.height}
                    loading="lazy"
                    decoding="async"
                    className={`mx-auto rounded-lg border border-slate-200 ${screenshot.size ?? "h-[min(15rem,76cqw)] w-auto max-w-full object-contain"}`}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="architecture" className={rule}>
        <CaseStudySectionLabel sections={sections} id="architecture" />
        <H2 className={heading}>Architecture at a glance</H2>
        <p className="mb-5 leading-7">
          The app separates UI, state, services and data so the browsing
          experience stays maintainable and easy to extend.
        </p>
        <ul
          role="list"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
        >
          {architecture.map(([title, items], index) => (
            <li
              key={title}
              className={`relative min-w-0 rounded-xl border border-slate-200 p-3 ${index % 2 ? "bg-theme-soft" : "bg-slate-50"}`}
            >
              <h3 className="mb-2 text-sm font-bold text-slate-900">{title}</h3>
              <dl className="divide-y divide-slate-200 rounded-lg bg-white/80 px-2">
                {items.map(([label, detail]) => (
                  <div key={label} className="py-2 text-xs leading-5">
                    <dt className="font-semibold text-slate-900">{label}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              {index < architecture.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-4 hidden w-4 -translate-y-1/2 text-center text-slate-700 lg:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="decisions" className={rule}>
        <CaseStudySectionLabel sections={sections} id="decisions" />
        <H2 className={heading}>Key front-end decisions</H2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {decisions.map(([title, points]) => (
            <div key={title} className={panel}>
              <h3 className="mb-2 font-bold text-slate-900">{title}</h3>
              <ul className="list-disc space-y-1 pl-4 text-sm leading-6">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="front-end-value" className={rule}>
        <div className="grid gap-6 rounded-xl bg-theme-deep p-5 text-theme-soft sm:p-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <CaseStudySectionLabel
              sections={sections}
              id="front-end-value"
              inverse
            />
            <H2 className="text-left! text-white!">
              What this project demonstrates for future roles
            </H2>
          </div>
          <div className="md:border-l md:border-theme-soft/30 md:pl-6">
            <p className="mb-4 leading-7">
              MiniStore shows the product thinking and front-end engineering
              that I bring to a role, from helping shoppers find the right
              product to making checkout feedback clear and predictable.
            </p>
            <ul role="list" className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-theme-soft/15 px-3 py-1 text-sm"
                >
                  <span aria-hidden="true" className="font-sans">✓ </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <div className="px-6 pb-8">{children}</div>
    </article>
  );
}
