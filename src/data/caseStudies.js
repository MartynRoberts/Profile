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
    slug: "master-site",
    title: "Master Site Framework",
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
    preview: {
      classification: "Professional work / JD Outdoor",
      description:
        "A shared front-end architecture supporting seven outdoor retail brands, improving consistency and maintainability through reusable templates, shared assets and a common development framework.",
      technologies: ["JavaScript", "CSS", "HTML", "Smarty"],
      cover: "/projects/aurora/selected-work-cover.webp",
      mediumCover: "/projects/aurora/selected-work-medium.webp",
      thumbnail: "/projects/aurora/selected-work-thumbnail.webp",
      alt: "Archived storefronts for GO Outdoors, Blacks, Millets and Ultimate Outdoors arranged in a two-by-two grid",
    },
    images: masterSiteImages,
  },
  {
    slug: "transfer-dashboard",
    title: "Transfer Dashboard",
    summary:
      "A full-stack analytics app for exploring transfers, squad valuations and club spending across Europe’s top five leagues.",
    scope: "Personal project / Full-stack development",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Recharts"],
    live: "https://football-transfer-dashboard.vercel.app/",
    source: "https://github.com/MartynRoberts/football-transfer-dashboard",
    preview: {
      classification: "Personal project / Data visualisation",
      description:
        "A football analytics platform that transforms complex transfer, club and player data into responsive, accessible interfaces, combining interactive visualisations with detailed statistical analysis.",
      technologies: ["React", "Next.js", "TypeScript", "Recharts", "PostgreSQL"],
      cover: "/projects/transfer-dashboard/selected-work-cover.webp",
      mediumCover: "/projects/transfer-dashboard/selected-work-medium.webp",
      thumbnail: "/projects/transfer-dashboard/selected-work-thumbnail.webp",
      alt: "Transfer Dashboard club spending view with charts ranking the biggest spenders and most efficient club spending",
    },
    images: [
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-desktop.jpg",
        previewWidths: [400, 768, 1200],
        alt: "Latest transfers shown as a table with clubs, fee, valuation and rating columns",
        caption: "Desktop",
        width: 1440,
        height: 900,
      },
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-mobile.jpg",
        previewWidths: [192, 390],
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
    preview: {
      classification: "Personal project / Ecommerce",
      description:
        "A responsive ecommerce application exploring the complete shopping journey, from product discovery and interactive shopping controls to reliable checkout behaviour and maintainable front-end architecture.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      cover: "/projects/ministore/selected-work-cover.webp",
      mediumCover: "/projects/ministore/selected-work-medium.webp",
      thumbnail: "/projects/ministore/selected-work-thumbnail.webp",
      alt: "MiniStore homepage showing the storefront hero, catalogue navigation and popular product categories",
    },
    images: [
      {
        src: "/projects/ministore/case-study-catalogue.jpg",
        previewWidths: [400, 768, 1152],
        alt: "MiniStore catalogue showing its product grid and product discovery controls",
        caption:
          "The live catalogue brings search, filters and product results together",
        width: 1440,
        height: 900,
      },
    ],
  },
].map((study) => ({ ...study, path: `/projects/${study.slug}` }));

export function findCaseStudy(pathname) {
  return caseStudies.find(
    (study) => study.path === pathname.replace(/\/$/, ""),
  );
}
