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
      "A full-stack analytics app for exploring transfers, squad valuations and club spending across Europe’s top five leagues.",
    scope: "Personal project / Full-stack development",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Recharts"],
    live: "https://football-transfer-dashboard.vercel.app/",
    source: "https://github.com/MartynRoberts/football-transfer-dashboard",
    images: [
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-desktop.jpg",
        alt: "Latest transfers shown as a table with clubs, fee, valuation and rating columns",
        caption: "Desktop",
        width: 1440,
        height: 900,
      },
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-mobile.jpg",
        alt: "Latest transfers shown as individually labelled cards on a phone-sized screen",
        caption: "Mobile",
        width: 390,
        height: 844,
      },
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
    title: "Master Site framework / JD Outdoor",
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
