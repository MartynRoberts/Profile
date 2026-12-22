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
  previewBase: `/projects/aurora/${slug}-gallery`,
  previewWidths: [
    ...(["blacks", "millets"].includes(slug) ? [208] : []),
    288,
    400,
    544,
    768,
    1024,
    ...(slug === "go-outdoors" ? [1200] : []),
  ],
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
    title: "Master Site",
    summary:
      "A shared frontend framework enabling seven UK retail brands to benefit from centralised development while maintaining their individual identity and functionality.",
    images: masterSiteImages,
    context: "JD Outdoor / Frontend architecture",
    technologies: ["JavaScript", "Sass", "Smarty"],
    extra: ["CSS custom properties", "Grunt", "jQuery"],
  },
  {
    slug: "custom-wordpress-framework",
    title: "Custom WordPress Framework",
    summary:
      "A reusable WordPress theme and plugin framework designed to streamline the development of bespoke small-business websites and simplify content management for clients.",
    images: [
      {
        src: "/projects/business-details-1120.webp",
        width: 1120,
        height: 741,
        previewWidths: [288, 400, 544, 768, 928, 1120],
        alt: "WordPress Business details editor showing the public telephone, email, contact page and service areas for Example Joinery.",
        caption:
          "The Profile tab groups the details a client can update in one place.",
      },
    ],
    context: "Personal project / WordPress development",
    technologies: ["WordPress", "PHP", "JavaScript", "CSS"],
    extra: [],
  },
  {
    slug: "transfer-dashboard",
    title: "Transfer Dashboard",
    summary:
      "An interactive football analytics dashboard for exploring transfer activity, comparing club expenditure and visualising historical trends.",
    live: "https://football-transfer-dashboard.vercel.app/",
    source: "https://github.com/MartynRoberts/football-transfer-dashboard",
    images: [
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-desktop.jpg",
        previewWidths: [288, 400, 480, 608, 768, 928, 1200],
        alt: "Latest transfers shown as a table with clubs, fee, valuation and rating columns",
        caption: "Desktop",
        width: 1440,
        height: 900,
      },
      {
        type: "image",
        src: "/projects/transfer-dashboard/case-study-mobile.jpg",
        previewWidths: [96, 144, 192, 288, 390],
        alt: "Latest transfers shown as individually labelled cards on a phone-sized screen",
        caption: "Mobile",
        width: 390,
        height: 844,
      },
    ],
    context: "Personal project / Data visualisation",
    technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "Recharts"],
    extra: ["Prisma"],
  },
  {
    slug: "ministore",
    title: "MiniStore",
    summary:
      "A modern React e-commerce application covering the complete shopping journey, from product discovery and basket management to checkout.",
    live: "https://ministore-eight.vercel.app/",
    source: "https://github.com/MartynRoberts/ministore",
    images: [
      {
        src: "/projects/ministore/case-study-catalogue.jpg",
        previewWidths: [288, 400, 544, 768, 928, 1152],
        alt: "MiniStore catalogue showing its product grid and product discovery controls",
        caption:
          "The live catalogue brings search, filters and product results together",
        width: 1440,
        height: 900,
      },
    ],
    context: "Personal project / E-commerce",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    extra: ["PostgreSQL", "SQLite"],
  },
].map((study) => ({
  ...study,
  path: `/projects/${study.slug}`,
  illustration: `/projects/${study.slug}.svg`,
  stack: [...study.technologies, ...study.extra],
}));

export function findCaseStudy(pathname) {
  return caseStudies.find(
    (study) => study.path === pathname.replace(/\/$/, ""),
  );
}
