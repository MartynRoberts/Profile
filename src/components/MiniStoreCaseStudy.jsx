import { useEffect, useState } from "react";
import TransferPerformanceChart from "./TransferPerformanceChart";
import { mobileCatalogue } from "../data/caseStudies";
import { CaseStudyHeader } from "./CaseStudyHero";
import { CaseStudyScreenshot, CaseStudySectionLabel } from "./CaseStudyUI";
import { H2 } from "./UI/Header";
import Section from "./UI/Section";

const sections = [
  {
    id: "overview",
    link: "Overview",
    label: "Overview",
    title: "Applying commercial e-commerce experience",
    Content: Overview,
  },
  {
    id: "features",
    link: "Shopping",
    label: "Shopping journey",
    title: "From search to checkout",
    Content: Shopping,
  },
  {
    id: "architecture",
    link: "Architecture",
    label: "Architecture",
    title: "How MiniStore is organised",
    Content: Architecture,
  },
  {
    id: "decisions",
    link: "Decisions",
    label: "Engineering decisions",
    title: "Key decisions and trade-offs",
    Content: Decisions,
  },
  {
    id: "performance",
    link: "Performance",
    label: "Performance and accessibility",
    title: "Page performance and keyboard access",
    Content: Performance,
  },
  {
    id: "testing",
    link: "Testing",
    label: "Testing and reliability",
    title: "Testing real-world shopping scenarios",
    Content: Testing,
  },
  {
    id: "front-end-value",
    link: "Reflection",
    label: "Reflection",
    title: "Revisiting familiar challenges",
    Content: Reflection,
  },
];

const navigation = sections.map(({ id, link }) => [id, link]);
const labels = sections.map(({ id, label }) => [id, label]);
const notes = "grid gap-6 md:grid-cols-2";

function Overview() {
  return (
    <div className="max-w-[68ch] space-y-4">
      <p>
        After more than a decade developing e-commerce sites for UK retailers, I
        wanted to try my hand at creating my own e-commerce experience using
        React and Next.js. How do you keep a shop feeling responsive when prices
        and stock can change between browsing and checkout?
      </p>
      <p>MiniStore simulates the order process without taking payments.</p>
    </div>
  );
}

const steps = [
  [
    "Find a product",
    "Search the catalogue, narrow the results with filters and choose how to sort them.",
    mobileCatalogue,
  ],
  [
    "Choose a variant",
    "Review product images and check which sizes are available before adding an item.",
    {
      src: "/projects/ministore/section-2-product.webp",
      previewWidths: [288, 448],
      alt: "MiniStore product gallery showing a red check shirt and four photo thumbnails",
      width: 611,
      height: 523,
    },
  ],
  [
    "Review the basket",
    "Check quantities and the total cost before checkout.",
    {
      src: "/projects/ministore/section-2-basket.webp",
      previewWidths: [224, 352],
      alt: "MiniStore basket drawer with a watch, quantity controls, subtotal and Checkout button",
      width: 502,
      height: 534,
    },
  ],
];

function Shopping() {
  return (
    <div className="grid gap-8 min-[900px]:grid-cols-3 min-[900px]:gap-6">
      {steps.map(([title, description, image]) => (
        <figure key={title}>
          <div className="mb-5 flex h-72 items-center justify-center rounded-xl bg-white p-4">
            <CaseStudyScreenshot
              image={image}
              includeOriginal
              sizes={`${(16 * image.width) / image.height}rem`}
              loading="lazy"
              decoding="async"
              className="h-full w-auto max-w-full rounded-lg object-contain"
            />
          </div>
          <figcaption>
            <h3>{title}</h3>
            <p>{description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const icons = {
  screen: "M3 4h18v12H3zM12 16v4m-5 0h10",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16",
  data: "M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7l1-8Z",
};

const architecture = [
  [
    "screen",
    "Interface",
    "Next.js pages share React components for product cards, filters, forms and modals.",
  ],
  [
    "bolt",
    "State management",
    "The application separates browser navigation state, temporary selections and server-managed data.",
  ],
  [
    "code",
    "Application services",
    "Catalogue, basket and checkout services handle product queries, basket changes and simulated orders.",
  ],
  [
    "data",
    "Data access",
    "A typed adapter converts external product records into a consistent format. The database stores shopping sessions, stock and orders.",
  ],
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

function Architecture() {
  return (
    <ul role="list" className="grid gap-5 md:grid-cols-2">
      {architecture.map(([icon, title, description]) => (
        <li
          key={title}
          className="rounded-xl border border-slate-200 bg-white p-5 md:p-6"
        >
          <h3 className="flex items-center gap-3">
            <Icon name={icon} />
            {title}
          </h3>
          <p>{description}</p>
        </li>
      ))}
    </ul>
  );
}

const decisions = [
  [
    "Keeping searches shareable",
    "I stored search terms, filters and sort order in the URL so shoppers could bookmark a search or share it with someone else. Keeping those choices in component state alone would lose them on a page reload.",
  ],
  [
    "Saving favourites immediately",
    "I used optimistic updates so the heart changes as soon as a shopper selects it. Saving in the background makes the interaction feel faster, but it also means the interface needs to recover if the request fails.",
  ],
  [
    "Checking the order total",
    "A price or stock level can change while a product sits in the basket. I kept the final checks and calculations on the server so the order uses current figures, even when the shopper has left the page open.",
  ],
];

function Decisions() {
  return (
    <div className="divide-y divide-slate-200">
      {decisions.map(([title, reasoning]) => (
        <div
          key={title}
          className="grid py-6 first:pt-0 last:pb-0 md:grid-cols-[3fr_7fr] md:gap-8"
        >
          <h3>{title}</h3>
          <p>{reasoning}</p>
        </div>
      ))}
    </div>
  );
}

const audits = [
  {
    name: "Product catalogue (/products)",
    path: "/products",
    scores: [
      { score: 100, lcp: "1.73 s", tbt: "6.5 ms", cls: "0" },
      { score: 100, lcp: "0.49 s", tbt: "0 ms", cls: "0" },
    ],
  },
];

function Performance({ live }) {
  return (
    <>
      {audits.length > 0 && (
        <div className="mb-8">
          <TransferPerformanceChart
            live={live}
            performanceAudits={audits}
            caption="MiniStore catalogue performance"
            methodology="I tested a local production build with cached product images, local catalogue data and analytics blocked. Each figure is the median of three Lighthouse 13.8.0 runs per device preset on 22 December 2026. These are lab results. Real shoppers’ experiences can vary."
          />
        </div>
      )}
      <div className={notes}>
        <div>
          <h3>Catalogue performance</h3>
          <p>
            I gave the first product image priority and reserved a square space
            for each photo. That keeps the product name and price in place as
            the image loads.
          </p>
        </div>
        <div>
          <h3>Keyboard navigation</h3>
          <p>
            I could see which category and size controls had focus. Adding a
            product variant to the basket moved focus to the basket’s close
            button. Pressing Escape returned it to the button I’d used to add
            the variant.
          </p>
        </div>
      </div>
    </>
  );
}

const scenarios = [
  [
    "Basket quantity exceeds available stock",
    "In the stock test, checkout rejected 11 shirts across two sizes when only 10 were available.",
  ],
  [
    "A price changes",
    "The automated checkout test confirmed that the server rejected the order and kept the item in the basket.",
  ],
  [
    "A favourite fails to save",
    "In a component test, a failed removal restored the favourite and triggered an alert.",
  ],
  [
    "The shopper reloads the page",
    "In Chromium, the basket still contained the shirt in size M after I reloaded the page.",
  ],
  [
    "A variant becomes unavailable",
    "In a local simulation, changing a product’s available options marked an existing basket item as unavailable and blocked checkout.",
  ],
  [
    "Checkout details are invalid",
    "Server tests caught an invalid email address and postcode. In Chromium, submitting an empty form focused the first required field and showed a prompt.",
  ],
];

function Testing() {
  return (
    <>
      <p className="max-w-[68ch]">
        A checkout can work perfectly when the catalogue stays unchanged. The
        more revealing cases arise when availability changes, a request fails or
        a shopper returns to an earlier session.
      </p>
      <table className="my-8 w-full table-fixed text-left text-sm sm:text-base">
        <caption className="mb-3 text-left text-white">
          Automated tests, a local simulation and a Chromium walkthrough
        </caption>
        <thead className="bg-white">
          <tr>
            <th scope="col" className="w-2/5 p-2 sm:w-1/3 sm:p-4">
              Scenario
            </th>
            <th scope="col" className="p-2 sm:p-4">
              Result
            </th>
          </tr>
        </thead>
        <tbody>
          {scenarios.map(([scenario, result]) => (
            <tr key={scenario} className="border-b border-slate-200 align-top">
              <th scope="row" className="p-2 font-normal text-white sm:p-4">
                {scenario}
              </th>
              <td className="p-2 sm:p-4">{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={notes}>
        <div>
          <h3>Automated testing</h3>
          <p>
            Node.js tests cover basket and checkout logic. Jest and React
            Testing Library cover component behaviour. Storybook documents
            components, while Playwright exercises interactions in the browser.
          </p>
        </div>
        <div>
          <h3>Build and deployment</h3>
          <p>
            GitHub Actions runs checks and tests on pull requests and changes to
            the main branch, then builds and deploys the application to Vercel.
          </p>
        </div>
      </div>
    </>
  );
}

function Reflection() {
  return (
    <div className="max-w-[68ch] space-y-4">
      <p>
        Having spent much of my career working on established e-commerce
        platforms, I enjoyed the opportunity to build a smaller application from
        the ground up and make my own decisions about how it should be
        structured.
      </p>
      <p>
        The process allowed me to draw on that commercial experience while
        exploring the practicalities of using React, Next.js and TypeScript to
        approach many of the same development challenges.
      </p>
    </div>
  );
}

export default function MiniStoreCaseStudy({ study, children }) {
  const [activeSection, setActiveSection] = useState();

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function updateSection() {
      const root = document.documentElement;
      const atEnd =
        window.scrollY + window.innerHeight >= root.scrollHeight - 1;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 40;
      const current = atEnd
        ? targets.at(-1)
        : targets.findLast(
            (target) => target.getBoundingClientRect().top <= offset,
          );
      setActiveSection(current?.id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <article className="text-slate-600">
      <CaseStudyHeader
        study={study}
        sections={navigation}
        activeSection={activeSection}
      />
      {sections.map(({ id, title, Content }) => (
        <Section key={id} id={id} className="border-t border-slate-200">
          <div
            className={
              Content === Reflection
                ? "rounded-xl bg-white p-5 md:p-10"
                : undefined
            }
          >
            <CaseStudySectionLabel sections={labels} id={id} />
            <H2 className="mb-6 text-left! text-black!">{title}</H2>
            <Content live={study.live} />
          </div>
        </Section>
      ))}
      {children}
    </article>
  );
}
