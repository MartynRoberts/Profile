export const caseStudyAction =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-theme-dark px-4 py-2 text-sm font-semibold text-white hover:bg-theme-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-dark";

const masterSiteImages = [
  ["go-outdoors", "GO Outdoors"],
  ["blacks", "Blacks"],
  ["millets", "Millets"],
  ["ultimate-outdoors", "Ultimate Outdoors"],
  ["brasher", "Brasher"],
  ["eurohike", "Eurohike"],
  ["peter-storm", "Peter Storm"],
].map(([slug, brand]) => ({
  src: `/projects/aurora/${slug}.jpg`,
  alt: `${brand} storefront showing its branded header, navigation and homepage campaign`,
  brand,
  type: "image",
  caption: brand,
  width: 1440,
  height: 900,
}));

export const caseStudies = [
  {
    slug: "transfer-dashboard",
    title: "Transfer Dashboard",
    summary:
      "Making football transfer data easy to explore across clubs, leagues and seasons.",
    scope: "Personal project · Full-stack development",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Recharts"],
    live: "https://football-transfer-dashboard.vercel.app/",
    source: "https://github.com/MartynRoberts/football-transfer-dashboard",
    images: [
      {
        src: "/projects/transfer-dashboard/case-study-desktop.jpg",
        alt: "Latest transfers shown as a table with clubs, fee, valuation and rating columns",
        caption: "Desktop · Scan fees and valuations across rows",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/transfer-dashboard/case-study-mobile.jpg",
        alt: "Latest transfers shown as individually labelled cards on a phone-sized screen",
        caption: "Mobile · Read each transfer with its field labels",
        width: 390,
        height: 844,
      },
    ],
    flow: [
      "Football data API",
      "Staged imports",
      "PostgreSQL via Prisma",
      "Next.js dashboard",
    ],
    sections: [
      [
        "From a football interest to a usable dashboard",
        "I wanted to show that I could build a data-rich web app that still felt easy to use. Football analytics gave me a subject I already cared about and a set of familiar questions to design around: who moved, what did the club pay, and how did the fee compare with the player's valuation? The dashboard brings those questions together across Europe's top five leagues.",
      ],
      [
        "Build the dataset in stages",
        "The import starts with leagues and clubs, then uses first-team squads to establish player records. Later stages enrich those records with transfers, market values, injuries and playing statistics. A transfer involving an in-scope club can retain an out-of-scope club as a minimal reference, so the move still has both sides when the data provides them.",
        "Derived player metrics run after the source imports. Prisma upserts and season-specific sync markers let selected stages be rerun without starting the entire import over. The upstream service is the community Transfermarkt API, which can run in Docker during bulk imports. The imported records support the app's queries and comparisons.",
      ],
      [
        "Compare fees with valuations",
        "A rating uses the transfer fee divided by the recorded market value. A zero fee with a positive valuation receives the highest rating. A missing fee or a missing or non-positive valuation leaves the transfer unrated. The associated percentage difference tells readers how far the fee was above or below the valuation. This is a comparison with a recorded estimate. Wages, contract terms and how a player performs after the move are outside that calculation.",
      ],
      [
        "Model two football calendars",
        "Transfer activity can start for an incoming season while the playing statistics still describe the previous one. Separate selectors let summer transfers use the incoming season while squad and performance views use the current playing season. The implementation explicitly models that transition, avoiding an early switch to an empty set of playing statistics.",
      ],
      [
        "Keep context on small screens",
        "Desktop users can compare columns across many transfers. On small screens, CSS presents the same table rows as stacked cards, with a visible label beside each field. The markup retains the table roles and scoped headers, while mobile-only duplicate labels are hidden from assistive technology. Player and club links are available in both layouts.",
      ],
      [
        "Quality and limitations",
        "The repository includes business-rule tests, responsive markup tests and automated accessibility checks for selected components. The homepage, league index and alphabetical player browse routes declare 60-second revalidation. That controls when a page can be regenerated. The underlying records still depend on source coverage and on when the import stages were last run.",
      ],
    ],
  },
  {
    slug: "ministore",
    title: "MiniStore",
    summary:
      "An ecommerce demo that puts product discovery, basket feedback and checkout rules into practice.",
    scope: "Personal project · Full-stack development",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "SQLite", "Tailwind CSS"],
    live: "https://ministore-eight.vercel.app/",
    source: "https://github.com/MartynRoberts/ministore",
    images: [
      {
        src: "/projects/ministore/case-study-catalogue.jpg",
        alt: "MiniStore catalogue showing its product grid and product discovery controls",
        caption:
          "The live catalogue brings search, filters and product results together",
        width: 1440,
        height: 900,
      },
    ],
    flow: [
      "Basket",
      "Server quote and stock reservation",
      "Simulated payment",
      "Session-scoped order",
    ],
    sections: [
      [
        "Bring retail UX experience into a personal project",
        "I built MiniStore to show how I apply my ecommerce experience when I own the whole shopping journey. Product discovery, clear basket feedback and a checkout that handles price changes and stock shortages are central to the demo. Payments are simulated.",
      ],
      [
        "Keep product discovery predictable",
        "A provider adapter validates DummyJSON responses and maps them to an application-owned product type. The browsing feed is cached and can fall back to a local snapshot when the provider request or payload fails. The UI and catalogue rules can work with the same product shape in either case.",
        "The catalogue uses URL parameters for search, category, sort and page. A shopper can bookmark a result or use the browser history to return to it. The header search debounces suggestions and cancels superseded requests, so quick typing does not leave stale results competing for attention.",
      ],
      [
        "Recalculate the quote on the server",
        "Checkout fetches supplier data without using the browsing cache or snapshot. The server calculates prices and delivery in integer pence, checks shared inventory and holds stock for 15 minutes when checkout starts. At submission it validates delivery details, the session, the quote fingerprint and the held quantities. An order cannot proceed when current supplier data is unavailable.",
      ],
      [
        "Handle retries and payment outcomes",
        "Approved demo payments commit the reservation and save an order. Pending payments retain the hold while the order awaits a transition. A declined payment releases the hold and leaves the basket available for another attempt. A unique checkout ID and session-scoped order lookup allow a retry to return the existing order. The protected admin area can update stock and move orders through the supported states.",
      ],
      [
        "Test the failure paths",
        "The repository tests price and basket changes, stock contention, expiry, failed transactions and access to another session's order. Those persistence tests use SQLite. The application also supports a Neon Postgres backend, which implements transactions and locks around inventory changes. GitHub Actions runs the test suite before the Vercel deployment workflow builds the app.",
      ],
    ],
  },
  {
    slug: "master-site",
    title: "Master Site framework · JD Outdoor",
    summary:
      "A shared ecommerce frontend I created at JD Outdoor and rolled out across seven retail brands.",
    scope: "Senior Front-End Developer · JD Outdoor",
    stack: [
      "Smarty",
      "Sass",
      "CSS custom properties",
      "JavaScript / jQuery",
      "Grunt",
    ],
    images: masterSiteImages,
  },
].map((study) => ({ ...study, path: `/projects/${study.slug}` }));

export function findCaseStudy(pathname) {
  return caseStudies.find(
    (study) => study.path === pathname.replace(/\/$/, ""),
  );
}
