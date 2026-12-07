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
