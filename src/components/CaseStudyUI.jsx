const link =
  "font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark";
const labelStyle = "context";
const sectionNumber = (index) => String(index + 1).padStart(2, "0");

export function CaseStudyBackLink() {
  return (
    <a
      className={`inline-flex min-h-11 items-center text-theme-dark ${link}`}
      href="/#work"
    >
      <span aria-hidden="true" className="mr-2">
        ←
      </span>
      Back to selected work
    </a>
  );
}

export function CaseStudySectionLabel({ sections, id, inverse = false }) {
  const index = sections.findIndex(([sectionId]) => sectionId === id);

  return (
    <p
      className={`mb-3 tracking-widest ${labelStyle} ${inverse ? "text-theme-soft!" : ""}`}
    >
      {sectionNumber(index)} / {sections[index][1]}
    </p>
  );
}

export function CaseStudyContents({ sections, activeSection }) {
  return (
    <nav
      aria-label="On this page"
      className="flex flex-wrap gap-x-5 gap-y-1"
    >
      {sections.map(([id, label], index) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={activeSection === id ? "location" : undefined}
          className={`inline-flex min-h-11 items-center gap-1.5 text-sm aria-[current=location]:decoration-2 ${link}`}
        >
          <span aria-hidden="true" className="font-serif">
            {sectionNumber(index)}
          </span>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function CaseStudyScreenshot({
  image,
  sizes,
  includeOriginal = false,
  ...props
}) {
  const base =
    image.previewBase ?? image.src.replace(/(?:-\d+)?\.(?:jpg|webp)$/, "");
  const sources = image.previewWidths.map(
    (width) => `${base}-${width}.webp ${width}w`,
  );
  if (includeOriginal && image.width > image.previewWidths.at(-1)) {
    sources.push(`${image.src} ${image.width}w`);
  }

  return (
    <img
      src={image.src}
      srcSet={sources.join(", ")}
      sizes={props.loading === "lazy" ? `auto, ${sizes}` : sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      {...props}
    />
  );
}
