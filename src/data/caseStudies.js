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

function wordpressImage(name, alt, width, height, previewWidths) {
  return {
    type: "image",
    src: `/projects/wordpress/${name}.webp`,
    alt, width, height, previewWidths,
  };
}

const dashboard = wordpressImage(
  "merebank-dashboard",
  "Merebank’s WordPress dashboard with visitor trends, quick actions and website health checks.",
  1719, 1262, [400, 768, 1120],
);
const homepage = wordpressImage(
  "homepage-mobile",
  "Merebank Civil Works mobile homepage promoting civil engineering and specialist paving.",
  390, 844, [96, 192, 288],
);

const transferDesktop = {
  type: "image",
  src: "/projects/transfer-dashboard/case-study-desktop.jpg",
  previewWidths: [288, 400, 480, 608, 768, 928, 1200],
  alt: "Latest transfers shown as a table with clubs, fee, valuation and rating columns",
  caption: "Desktop",
  width: 1440,
  height: 900,
};

const transferMobile = {
  type: "image",
  src: "/projects/transfer-dashboard/case-study-mobile.jpg",
  previewWidths: [96, 144, 192, 288, 390],
  alt: "Latest transfers shown as individually labelled cards on a phone-sized screen",
  caption: "Mobile",
  width: 390,
  height: 844,
};

const catalogue = {
  src: "/projects/ministore/case-study-catalogue.jpg",
  previewWidths: [288, 400, 544, 768, 928, 1152],
  alt: "MiniStore catalogue showing its product grid and product discovery controls",
  caption:
    "The live catalogue brings search, filters and product results together",
  width: 1440,
  height: 900,
};

export const mobileCatalogue = {
  src: "/projects/ministore/section-2-responsive.webp",
  previewWidths: [136, 272],
  alt: "MiniStore’s mobile shirts catalogue with search, category and sorting controls",
  width: 371,
  height: 664,
};

/** @typedef {import("../components/ProjectSummary").ProjectSummaryProps["items"]} SummaryItems */

/** @satisfies {Array<{ summaryItems: SummaryItems, media: import("../components/CaseStudyHero").CaseStudyMediaProps, [key: string]: unknown }>} */
const projects = [
  {
    slug: "master-site",
    description:
      "I brought seven separate front-end codebases together into a central framework on the Aurora Commerce platform. All shared the core shopping features while each brand kept its own theme, content and configuration.",
    media: {
      variant: "illustration",
      image: {
        src: "/projects/master-site.svg",
        width: 480,
        height: 360,
        alt: "",
      },
    },
    title: "Master Site",
    summaryItems: [
      { label: "Scope", value: "Seven retail brands" },
      { label: "Consolidation", value: "One shared frontend" },
      { label: "Configuration", value: "Brand-level overrides" },
    ],
    summary:
      "A shared frontend framework enabling seven UK retail brands to benefit from centralised development while maintaining their individual identity and functionality.",
    images: masterSiteImages,
    context: "JD Outdoor / Frontend architecture",
    technologies: ["JavaScript", "Sass", "Smarty"],
    extra: ["CSS custom properties", "Grunt", "jQuery"],
  },
  {
    slug: "custom-wordpress-framework",
    description:
      "A reusable WordPress block theme and companion plugin for building bespoke small-business websites. A custom dashboard brings together visitor analytics, website health checks and everyday editing tasks.",
    media: {
      variant: "responsive",
      desktop: dashboard,
      mobile: homepage,
      mobileAlt: homepage.alt,
    },
    title: "Custom WordPress Framework",
    summaryItems: [
      { label: "Site generation", value: "Configuration-driven setup" },
      { label: "Architecture", value: "Block theme and plugin" },
      { label: "Client experience", value: "Custom dashboard" },
    ],
    summary:
      "A reusable WordPress block theme and plugin for small-business websites, with automated setup, a custom client dashboard and a working demo.",
    live: "https://wordpress-employer-demo.vercel.app/",
    liveLabel: "Try the demo",
    images: {
      frontend: [
        wordpressImage("services", "Merebank’s desktop Services index with six links in two rows.", 1440, 960, [400, 768, 928]),
        wordpressImage("services-mobile", "The same Services index with full-width links on mobile.", 390, 844, [288]),
      ],
      "block-editor": [
        wordpressImage("editor", "WordPress block editor with the read-only Services toolbar and Manage Services link.", 1440, 960, [400, 768, 1120]),
      ],
      dashboard: [dashboard],
      "business-details": [
        wordpressImage("details", "Business details on desktop with the Profile tab selected and public contact fields.", 1440, 970, [400, 768, 928]),
        wordpressImage("details-mobile", "Business details on mobile with Profile, Locations, Opening hours, Links and Legal tabs.", 390, 844, [288]),
      ],
    },
    context: "Personal project / WordPress development",
    technologies: ["WordPress", "PHP", "JavaScript", "CSS"],
    extra: [],
  },
  {
    slug: "transfer-dashboard",
    description:
      "Bringing together my interests in football and software development, I created a full-stack analytics application for exploring transfer activity, comparing club expenditure and analysing player valuations.",
    media: {
      variant: "responsive",
      desktop: transferDesktop,
      mobile: transferMobile,
    },
    title: "Transfer Dashboard",
    summaryItems: [
      { label: "Scope", value: "Five European leagues" },
      { label: "Data pipeline", value: "Staged data imports" },
      { label: "Analysis", value: "Fee versus valuation" },
    ],
    summary:
      "An interactive football analytics dashboard for exploring transfer activity, comparing club expenditure and visualising historical trends.",
    live: "https://football-transfer-dashboard.vercel.app/",
    source: "https://github.com/MartynRoberts/football-transfer-dashboard",
    images: [transferDesktop, transferMobile],
    context: "Personal project / Data visualisation",
    technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "Recharts"],
    extra: ["Prisma"],
  },
  {
    slug: "ministore",
    description:
      "A full-stack e-commerce application built with Next.js, React and TypeScript, covering the complete shopping journey from product discovery and variant selection through to basket management and checkout.",
    media: {
      variant: "responsive",
      desktop: catalogue,
      mobile: mobileCatalogue,
    },
    title: "MiniStore",
    summaryItems: [
      { label: "Product discovery", value: "Shareable search filters" },
      { label: "User experience", value: "Optimistic UI updates" },
      { label: "Checkout", value: "Server-side validation" },
    ],
    summary:
      "A modern React e-commerce application covering the complete shopping journey, from product discovery and basket management to checkout.",
    live: "https://ministore-eight.vercel.app/",
    source: "https://github.com/MartynRoberts/ministore",
    images: [catalogue],
    context: "Personal project / E-commerce",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    extra: ["PostgreSQL", "SQLite"],
  },
];

export const caseStudies = projects.map((study) => ({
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
