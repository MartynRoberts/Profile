import {
  CaseStudyBackLink,
  CaseStudyContents,
  StudyIntro,
  CaseStudyScreenshot,
  CaseStudySectionLabel,
} from "./CaseStudyUI";
import { H2 } from "./UI/Header";
import Section from "./UI/Section";

const sections = [
  ["overview", "Overview"],
  ["features", "Feature highlights"],
  ["architecture", "Architecture at a glance"],
  ["decisions", "Key front-end decisions"],
  ["front-end-value", "Reflection"],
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
    "Help shoppers find relevant products through search, filtering and sorting.",
  ],
  [
    "basket",
    "Basket and checkout",
    "Provide a consistent purchasing journey with server-side stock and pricing validation.",
  ],
  [
    "screen",
    "Responsive experience",
    "Maintain usability and accessibility across desktop, tablet and mobile devices.",
  ],
  [
    "code",
    "Application architecture",
    "Integrate external product data, persistent storage and reusable components within a maintainable architecture.",
  ],
];

const features = [
  [
    "Responsive and accessible interface",
    "Responsive layouts adapt to different screen sizes, supported by semantic HTML, keyboard-accessible controls and visible focus states.",
    "lg:col-span-4",
    {
      src: "/projects/ministore/section-2-responsive.webp",
      previewWidths: [136, 272],
      alt: "MiniStore’s mobile shirts catalogue with search, category and sorting controls",
      width: 371,
      height: 664,
    },
  ],
  [
    "Product details and variants",
    "Product pages combine imagery, variant selection and server-backed stock availability, allowing shoppers to review available options before adding items to their basket.",
    "lg:col-span-4",
    {
      src: "/projects/ministore/section-2-product.webp",
      previewWidths: [288, 448],
      alt: "MiniStore product gallery showing a red check shirt and four photo thumbnails",
      width: 611,
      height: 523,
    },
  ],
  [
    "Basket and checkout",
    "A persistent shopping basket with server-calculated totals, delivery options and validation for changes in stock availability and pricing.",
    "lg:col-span-4",
    {
      src: "/projects/ministore/section-2-basket.webp",
      previewWidths: [224, 352],
      alt: "MiniStore basket drawer with a watch, quantity controls, subtotal and Checkout button",
      width: 502,
      height: 534,
    },
  ],
];

const architecture = [
  [
    "Presentation layer",
    [
      ["Next.js / React", "Catalogue, product, checkout and admin pages"],
      [
        "Reusable components",
        "Shared product cards, form controls and interface elements.",
      ],
      [
        "Responsive layouts",
        "Adaptive layouts for desktop, tablet and mobile devices.",
      ],
    ],
  ],
  [
    "State management",
    [
      [
        "URL state",
        "Shareable search queries, filters and sorting preferences.",
      ],
      [
        "Local component state",
        "Temporary interface state, including variant selections and form inputs.",
      ],
      [
        "Server-managed data",
        "Authoritative stock availability, pricing and checkout calculations.",
      ],
    ],
  ],
  [
    "Application services",
    [
      [
        "Catalogue service",
        "Product retrieval, filtering, searching and pagination.",
      ],
      ["Basket service", "Adding, updating and removing basket items."],
      [
        "Checkout service",
        "Order validation, creation and tracking of simulated purchases.",
      ],
    ],
  ],
  [
    "Data access",
    [
      [
        "Product normalisation",
        "Consistent data structures for products and variants.",
      ],
      [
        "API integration",
        "Typed access to external product data with error handling.",
      ],
      [
        "Persistent storage",
        "PostgreSQL and SQLite storage for shopping sessions, stock and order data.",
      ],
    ],
  ],
  [
    "Testing and deployment",
    [
      ["Vercel", "Production builds and application hosting."],
      [
        "GitHub Actions",
        "Automated checks and tests on changes to the main branch.",
      ],
      [
        "Jest and React Testing Library",
        "Unit and integration testing of key application behaviour.",
      ],
      [
        "Storybook and Playwright",
        "Component documentation and browser-based interaction testing.",
      ],
    ],
  ],
];

const decisions = [
  [
    "Shareable URL state",
    [
      "Search queries, filters and sorting preferences are stored in the URL, allowing shoppers to bookmark results, share product selections and retain their browsing context when navigating backwards and forwards.",
    ],
  ],
  [
    "Optimistic UI updates",
    [
      "Actions such as adding products to favourites update the interface immediately while changes are persisted in the background. This reduces perceived latency while allowing the application to handle unsuccessful requests.",
    ],
  ],
  [
    "Responsive design",
    [
      "A mobile-first approach provides a consistent shopping experience across screen sizes, adapting product layouts, navigation and checkout interfaces to the available space.",
    ],
  ],
  [
    "Reusable components",
    [
      "Product cards, filters, form controls and modals are built as reusable components, reducing duplication and maintaining consistency across the application.",
    ],
  ],
  [
    "Accessibility and testing",
    [
      "Semantic HTML, keyboard navigation and visible focus states support accessible interactions. Automated tests using Jest and React Testing Library help identify regressions as functionality evolves.",
    ],
  ],
  [
    "Server-side checkout validation",
    [
      "Stock availability, pricing and order totals are validated on the server, ensuring that checkout calculations reflect current product data rather than relying solely on values held in the browser.",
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
          <div className="flex items-start gap-2">
            <Icon name={icon} />
            <h3>{title}</h3>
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
      <header className="pt-8 sm:pt-12">
        <CaseStudyBackLink />
        <div className="mt-8 grid items-center gap-8 pb-10 md:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <StudyIntro study={study}>
              A full-stack e-commerce application built with Next.js, React and
              TypeScript, covering the complete shopping journey from product
              discovery and variant selection through to basket management and
              checkout.
            </StudyIntro>
          </div>
          <figure className="min-w-0 overflow-hidden rounded-xl border border-slate-200 shadow-lg">
            <BrowserBar />
            <CaseStudyScreenshot
              image={catalogue}
              sizes="(min-width: 64rem) min(534px, calc(44.4vw - 26px)), (min-width: 48rem) calc(44.4vw - 18px), calc(100vw - 50px)"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </figure>
        </div>
        <dl className="grid gap-x-5 gap-y-4 border-y border-slate-200 py-5 sm:grid-cols-1 lg:grid-cols-3">
          {[
            [
              "Stack",
              "React, Next.js, TypeScript, Tailwind CSS, PostgreSQL and SQLite",
              "layers",
            ],
            [
              "Focus",
              "Product discovery, responsive design, application architecture and accessibility",
              "search",
            ],
            [
              "Highlights",
              "Shareable search filters, optimistic UI updates, server-side checkout validation and reusable components",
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
            <H2 className={heading}>
              Applying commercial e-commerce experience
            </H2>
            <p className="leading-7">
              Having spent over a decade developing e-commerce websites for
              major UK retailers, I wanted to explore how that experience could
              be applied to a modern React and Next.js application.
            </p>
            <p>
              MiniStore focuses on the practical challenges of online retail,
              including product discovery, stock availability, basket
              persistence and checkout validation. The application simulates the
              complete checkout process without processing real payments.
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
        <H2 className={heading}>The shopping experience</H2>
        <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {features.map(([title, description, style, screenshot]) => (
            <li
              key={title}
              className={`flex min-w-0 flex-col rounded-xl border border-slate-200 p-5 sm:p-6 ${style}`}
            >
              <h3>{title}</h3>
              <span
                aria-hidden="true"
                className="mt-1 mb-3 block h-0.5 w-7 bg-theme-dark"
              />
              <p className="text-sm leading-6">{description}</p>
              {screenshot && (
                <div className="@container mt-auto pt-4">
                  <CaseStudyScreenshot
                    image={screenshot}
                    includeOriginal
                    sizes={`${(15 * screenshot.width) / screenshot.height}rem`}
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
        <H2 className={heading}>
          Separating presentation, application logic and data
        </H2>
        <p className="mb-5 leading-7">
          MiniStore separates presentation, state management, application
          services and data access into distinct responsibilities. This allows
          individual parts of the application to evolve independently while
          keeping commercial logic separate from interface components.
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
              <h3>{title}</h3>
              <dl className="divide-y divide-slate-200 rounded-lg bg-white/80 px-2">
                {items.map(([label, detail]) => (
                  <div key={label} className="py-2 text-xs leading-5">
                    <dt className="font-bold! text-slate-900">{label}</dt>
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
        <H2 className={heading}>Frontend architecture and design decisions</H2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {decisions.map(([title, points]) => (
            <div key={title} className={panel}>
              <h3>{title}</h3>
              <ul className="space-y-1 text-sm leading-6">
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
              Bringing commercial experience to modern development
            </H2>
          </div>
          <div className="md:border-l md:border-theme-soft/30 md:pl-6">
            <p className="mb-4 leading-7">
              MiniStore gave me the opportunity to revisit familiar e-commerce
              challenges using a modern JavaScript stack, drawing on my
              experience developing customer-facing functionality for
              established UK retailers. A particular focus was balancing
              immediate feedback in the browser with reliable server-side
              validation, while keeping the application accessible, maintainable
              and straightforward to extend.
            </p>
          </div>
        </div>
      </Section>
      {children}
    </article>
  );
}
