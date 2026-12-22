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

const businessDetails = {
  src: "/projects/business-details-1120.webp",
  width: 1120,
  height: 741,
  previewWidths: [288, 400, 544, 768, 928, 1120],
  alt: "WordPress Business details editor showing the public telephone, email, contact page and service areas for Example Joinery.",
  caption:
    "The Profile tab groups the details a client can update in one place.",
};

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
      "I developed a reusable theme and plugin framework for bespoke small-business websites. I wanted a quicker starting point for development and a simpler way for clients to edit their sites.",
    media: { variant: "browser", desktop: businessDetails },
    title: "Custom WordPress Framework",
    summaryItems: [
      { label: "Architecture", value: "Theme and plugin framework" },
      { label: "Development", value: "Reusable components" },
      { label: "Client experience", value: "Simplified content editing" },
    ],
    summary:
      "A reusable WordPress theme and plugin framework designed to streamline the development of bespoke small-business websites and simplify content management for clients.",
    images: [businessDetails],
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
