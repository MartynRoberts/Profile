import TechnologyTags from "./UI/TechnologyTags";
import {
  CaseStudyBackLink,
  CaseStudyContents,
  CaseStudyEyebrow,
  CaseStudyFacts,
  CaseStudySectionLabel,
} from "./CaseStudyUI";
import { H1, H2 } from "./UI/Header";
import Section from "./UI/Section";
import GalleryViewer, { GalleryZoomIcon } from "./GalleryViewer";

const panel = "min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-6";
const split = "grid gap-6 md:grid-cols-2 lg:gap-10";
const sectionClass = "border-t border-slate-200";
const themePanel = "rounded-xl bg-theme-deep text-theme-soft";
const diagramNode =
  "rounded-lg border border-theme-soft/25 bg-theme-soft/8 p-4";

const sections = [
  ["architecture", "Architecture"],
  ["configuration", "Configuration-driven rendering"],
  ["build", "Developer workflow"],
  ["core", "Core framework"],
  ["storefronts", "Storefronts"],
];

const scope = [
  [
    "Product discovery",
    "Product grids, mobile filters, quick look and grouped product swatches.",
  ],
  [
    "Product details",
    "Pricing, size guides, add-to-basket controls, bundles, stock checking and cross-sells.",
  ],
  [
    "Basket and checkout",
    "Mini-basket, loyalty, delivery choices and payment-provider templates.",
  ],
  [
    "Brand presentation",
    "Theme-specific navigation links, social footers, campaigns and typography.",
  ],
  ["Integrations", "Conditional analytics, third-party services and tracking."],
  [
    "Maintenance",
    "Common templates and build tasks give teams one place to update shared behaviour.",
  ],
];

function StepList({ steps }) {
  return (
    <ol className="grid gap-2">
      {steps.map(([title, detail], index) => (
        <li
          key={title}
          className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3"
        >
          <span
            aria-hidden="true"
            className="font-serif font-semibold text-theme"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <span
              className={
                detail ? "font-semibold text-slate-900" : "text-slate-900"
              }
            >
              {title}
            </span>
            {detail && <p className="mt-1 text-sm text-slate-700">{detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

function ArchitectureDiagram({ images }) {
  return (
    <figure className={`${themePanel} p-5 shadow-sm sm:p-6`}>
      <figcaption className="mb-4 font-serif text-sm font-semibold text-theme-soft">
        Architecture at a glance
      </figcaption>
      <div className={diagramNode}>
        <strong className="block text-lg text-white">Master Site</strong>
        <span className="text-sm">
          Shared templates, components and frontend assets
        </span>
      </div>
      <div className="py-2 text-center" aria-hidden="true">
        ↓
      </div>
      <div className={diagramNode}>
        <strong className="block text-lg text-white">
          Configuration and theme layer
        </strong>
        <span className="text-sm">
          Feature settings, language overrides and design tokens
        </span>
      </div>
      <div className="py-2 text-center" aria-hidden="true">
        ↓
      </div>
      <ul
        aria-label="Storefronts using Master Site"
        className="grid grid-cols-2 gap-2 text-center text-xs text-white sm:grid-cols-3"
      >
        {images.map(({ brand }) => (
          <li
            key={brand}
            className="grid place-items-center rounded-md border border-theme-soft/25 px-2 py-2"
          >
            {brand}
          </li>
        ))}
      </ul>
    </figure>
  );
}

const storefrontSizes = {
  featured: "(min-width: 1152px) 752px, (min-width: 768px) calc(66.67vw - 16px), calc(100vw - 50px)",
  sidebar: "(min-width: 1152px) 332px, (min-width: 768px) calc(33.33vw - 52px), calc(100vw - 50px)",
  grid: "(min-width: 1152px) 262px, (min-width: 1024px) calc(25vw - 26px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 50px)",
};

function StorefrontImage({ image, position, onEnlarge }) {
  const featured = position === "featured";
  const base = image.src.replace(".jpg", "-gallery");
  const widths = featured ? [400, 768, 1200] : [400, 768];
  const srcSet = widths.map((width) => `${base}-${width}.webp ${width}w`).join(", ");
  return (
    <figure
      className={`min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ${featured ? "md:row-span-2" : ""}`}
    >
      <figcaption className="flex items-center justify-between border-b border-slate-200 bg-theme-soft px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-1.5 rounded-full bg-theme" />
          <span className="size-1.5 rounded-full bg-theme" />
          <span className="size-1.5 rounded-full bg-theme" />
        </span>
        <span className="text-sm font-semibold">{image.brand}</span>
      </figcaption>
      <button
        type="button"
        aria-label={`Enlarge ${image.alt}`}
        aria-haspopup="dialog"
        onClick={onEnlarge}
        className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-theme-dark"
      >
        <img
          src={`${base}-768.webp`}
          srcSet={srcSet}
          sizes={storefrontSizes[position]}
          alt=""
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
        <GalleryZoomIcon className="absolute right-2 top-2" />
      </button>
    </figure>
  );
}

function StorefrontGallery({ media, openLightbox }) {
  const featuredImages = media.slice(0, 3);
  return (
    <>
      {/* Allow for the extra caption and gap in the two-card column. */}
      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,calc(66.6667%+1.125rem))_minmax(0,1fr)]">
        {featuredImages.map((image, index) => (
          <StorefrontImage
            key={image.src}
            image={image}
            position={index === 0 ? "featured" : "sidebar"}
            onEnlarge={(event) => openLightbox(event, index)}
          />
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {media.slice(featuredImages.length).map((image, index) => (
          <StorefrontImage
            key={image.src}
            image={image}
            position="grid"
            onEnlarge={(event) =>
              openLightbox(event, index + featuredImages.length)
            }
          />
        ))}
      </div>
    </>
  );
}

export default function MasterSiteCaseStudy({ study, children }) {
  return (
    <article className="text-slate-600">
      <header className="px-6 pt-8 sm:pt-12">
        <CaseStudyBackLink />
        <div className={`mt-10 ${split} items-center pb-10 sm:mt-14 sm:pb-14`}>
          <div className="min-w-0">
            <CaseStudyEyebrow>{study.title} / JD Outdoor</CaseStudyEyebrow>
            <H1 className="text-slate-900">
              One framework.
              <br />
              <span className="text-theme">Seven storefronts.</span>
            </H1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-slate-700">
              I created a framework (dubbed Master Site) at JD Outdoor, bringing
              shared ecommerce templates and frontend assets together on the
              Aurora Commerce platform. Each retail brand could use the same
              shopping features with its own theme, content and configuration.
            </p>
            <p className="mt-4 text-sm font-semibold text-slate-700">
              {study.scope}
            </p>
            <TechnologyTags stack={study.stack} />
          </div>
          <ArchitectureDiagram images={study.images} />
        </div>
        <CaseStudyFacts
          facts={[
            ["Rollout", "7 retail brands"],
            ["Shared core", "Reusable commerce templates"],
            ["Per theme", "Configuration and asset builds"],
          ]}
        />
        <CaseStudyContents sections={sections} />
      </header>

      <Section id="architecture" className={sectionClass}>
        <div className={split}>
          <div>
            <CaseStudySectionLabel sections={sections} id="architecture" />
            <H2 className="mb-4 text-black! text-left!">
              Centralised templates. Independent brand themes.
            </H2>
            <p className="leading-7">
              I organised product listings, product pages, basket and checkout
              in a central Smarty library. Smaller template includes handled
              reusable features. Each site’s theme supplied its typography,
              imagery and selected variants, including navigation quick links
              and social footer content.
            </p>
          </div>
          <figure className={`${themePanel} p-5 sm:p-6`}>
            <figcaption className="font-serif text-sm leading-6 text-theme-soft/75">
              <span aria-hidden="true"># </span>Simplified repository structure
            </figcaption>
            <ul role="list" className="space-y-6 font-serif text-sm leading-6">
              {[
                [
                  "mastersite.cloud/",
                  [
                    "_includes/",
                    "products/components/",
                    "basket/",
                    "checkout/",
                    "_integrations/",
                  ],
                ],
                [
                  "brand-domain/theme/",
                  [
                    "_config/",
                    "_includes/",
                    "_css/scss/theme.scss",
                    "tracking/",
                  ],
                ],
              ].map(([root, paths]) => (
                <li key={root}>
                  <code className="font-serif">{root}</code>
                  <ul role="list">
                    {paths.map((path, index) => (
                      <li key={path} className="flex gap-2">
                        <span aria-hidden="true" className="font-mono">
                          {index === paths.length - 1 ? "└─" : "├─"}
                        </span>
                        <code className="min-w-0 font-serif [overflow-wrap:anywhere]">
                          {path}
                        </code>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </Section>

      <Section id="configuration" className={sectionClass}>
        <CaseStudySectionLabel sections={sections} id="configuration" />
        <H2 className="mb-4 text-black! text-left!">
          Shared defaults, selective overrides
        </H2>
        <div className={split}>
          <div>
            <p className="mb-5 leading-7">
              The Smarty configuration loader reads shared settings and language
              files. When a theme file is enabled for that site, the loader
              applies it in the requested template scope. This keeps
              brand-specific settings alongside the theme.
            </p>
            <StepList
              steps={[
                [
                  "Load shared configuration",
                  "Read settings and language defaults, with an optional section.",
                ],
                [
                  "Apply enabled theme files",
                  "Load site-specific configuration in the requested Smarty scope.",
                ],
                [
                  "Render the storefront",
                  "Use settings to select components and theme styles to set their appearance.",
                ],
              ]}
            />
          </div>
          <div className={panel}>
            <h3 className="mb-2 text-xl font-bold">
              Theme-level design tokens
            </h3>
            <p className="mb-4 leading-7">
              CSS custom properties give shared components access to each
              brand’s typography, header colours and button styling.
            </p>
            <ul
              aria-label="Example theme properties"
              className={`${themePanel} space-y-2 p-4 font-serif text-sm [overflow-wrap:anywhere]`}
            >
              {[
                "--primary-font",
                "--header-background-colour",
                "--cta-border-radius",
              ].map((token) => (
                <li key={token}>
                  <code>{token}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="build" className={sectionClass}>
        <CaseStudySectionLabel sections={sections} id="build" />
        <H2 className="mb-4 text-black! text-left!">
          One build workflow for every site
        </H2>
        <p className="mb-6 max-w-prose leading-7">
          Grunt creates tasks for each configured site. File watchers run the
          relevant stylesheet or JavaScript tasks and write the outputs into
          that site’s own asset folders.
        </p>
        <div className={split}>
          <div className={panel}>
            <h3 className="mb-4 text-xl font-bold">Stylesheet pipeline</h3>
            <StepList
              steps={[
                ["Compile Sass or copy CSS"],
                ["Add browser prefixes"],
                ["Minify CSS into the site’s distribution folder"],
                ["Clean temporary files"],
              ]}
            />
          </div>
          <div className={panel}>
            <h3 className="mb-4 text-xl font-bold">JavaScript pipeline</h3>
            <StepList
              steps={[
                ["Watch the site’s development scripts"],
                ["Minify JavaScript and generate source maps"],
                ["Write to the site’s distribution folder"],
              ]}
            />
            <p className="mt-5 text-sm leading-6 text-slate-600">
              The shared header selects development or distribution assets
              according to the site environment.
            </p>
          </div>
        </div>
      </Section>

      <Section id="core" className={sectionClass}>
        <CaseStudySectionLabel sections={sections} id="core" />
        <H2 className="mb-4 text-black! text-left!">
          What the shared frontend covered
        </H2>
        <p className="mb-6 leading-7">
          The core files of Master Site delivered the main shopping journey as
          well as the presentation and integrations around it.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scope.map(([title, description]) => (
            <li key={title} className={panel}>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="leading-7">{description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="storefronts" className={sectionClass}>
        <CaseStudySectionLabel sections={sections} id="storefronts" />
        <H2 className="mb-4 text-black! text-left!">
          Master Site in production
        </H2>
        <p className="mb-6 leading-7">
          Compare the navigation and search across the seven outdoor brands.
          Note, these screens show the sites before the business moved the sites
          onto the Shopify platform.
        </p>
        <GalleryViewer
          media={study.images}
          title="Master Site storefronts"
          preview={StorefrontGallery}
        />
      </Section>
      <div className="px-6 pb-8">{children}</div>
    </article>
  );
}
