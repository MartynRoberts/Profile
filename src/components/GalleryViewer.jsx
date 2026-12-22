import { useEffect, useRef, useState } from "react";
import { CaseStudyScreenshot } from "./CaseStudyUI";
import { trackEvent } from "../utils/analytics";

export function GalleryZoomIcon({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 place-items-center rounded-full bg-slate-950/85 text-white group-hover:bg-theme-dark ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    </span>
  );
}

export function ArrowIcon({ direction }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-5 w-5 ${direction === "next" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m12.5 4-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The dialog limits both width and height, including in landscape.
function enlargedSizes({ width, height }) {
  const heightLimit = `${82 * width / height}vh`;
  return `(min-width: 40rem) min(80rem, calc(100vw - 4rem), ${heightLimit}), min(calc(100vw - 1.5rem), ${heightLimit})`;
}

export default function GalleryViewer({ media, title, preview: Preview, allowZoom = false }) {
  const [zoomed, setZoomed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  const activeItem = media[activeIndex];
  const hasMultipleItems = media.length > 1;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () => setReduceMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxOpen]);

  function showPrevious() {
    selectMedia((activeIndex - 1 + media.length) % media.length, "previous");
  }

  function showNext() {
    selectMedia((activeIndex + 1) % media.length, "next");
  }

  function selectMedia(index, method) {
    const item = media[index];
    setActiveIndex(index);
    trackEvent("Gallery Media Selected", {
      project: title,
      media: item.caption || `Media ${index + 1}`,
      type: item.type,
      method,
    });
  }

  function openLightbox(event, index = activeIndex) {
    const item = media[index];
    setActiveIndex(index);
    openerRef.current = event.currentTarget;
    dialogRef.current.showModal();
    closeButtonRef.current.focus();
    setLightboxOpen(true);
    trackEvent("Gallery Media Enlarged", {
      project: title,
      media: item.caption || `Media ${index + 1}`,
      type: item.type,
    });
  }

  function handleLightboxClose() {
    setZoomed(false);
    setLightboxOpen(false);
    openerRef.current?.focus();
  }

  return (
    <>
      <Preview
        media={media}
        title={title}
        activeIndex={activeIndex}
        activeItem={activeItem}
        reduceMotion={reduceMotion}
        showPrevious={showPrevious}
        showNext={showNext}
        selectMedia={selectMedia}
        openLightbox={openLightbox}
      />
      <dialog
        ref={dialogRef}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-slate-950/95 p-3 open:flex sm:p-8"
        aria-label={`${title} media viewer`}
        onClose={handleLightboxClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          ref={closeButtonRef}
          onClick={() => dialogRef.current.close()}
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-theme/15 text-2xl text-white transition hover:bg-theme/95 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 active:bg-white/20"
          aria-label="Close enlarged media"
        >
          ×
        </button>

        {allowZoom && (
          <button
            type="button"
            className="absolute left-4 top-4 z-10 min-h-11 cursor-pointer rounded-full px-4 text-sm text-white"
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? "Fit to screen" : "View full size"}
          </button>
        )}

        {lightboxOpen && zoomed && (
          <div
            role="region"
            aria-label="Full-size screenshot"
            tabIndex={0}
            className="absolute inset-x-4 top-20 bottom-4 overflow-auto"
          >
            <CaseStudyScreenshot
              image={activeItem}
              includeOriginal
              sizes={`${activeItem.width}px`}
              className="mx-auto max-w-none"
            />
          </div>
        )}

        {lightboxOpen && !zoomed && (
          <figure className="flex max-h-full w-full max-w-7xl flex-col items-center">
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
              {activeItem.type === "video" ? (
                <video
                  key={`large-${activeItem.src}`}
                  className="max-h-[82vh] max-w-full object-contain"
                  src={activeItem.src}
                  poster={activeItem.poster}
                  autoPlay={!reduceMotion}
                  controls
                  muted
                  loop
                  playsInline
                  aria-label={activeItem.alt}
                />
              ) : (
                <CaseStudyScreenshot
                  image={activeItem}
                  includeOriginal
                  sizes={enlargedSizes(activeItem)}
                  className="max-h-[82vh] max-w-full object-contain"
                />
              )}

              {hasMultipleItems && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={`Show previous ${title} media`}
                    className="absolute left-1 grid h-11 w-11 place-items-center rounded-full bg-theme/80 text-white shadow transition hover:bg-theme hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 sm:left-4"
                  >
                    <ArrowIcon direction="previous" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={`Show next ${title} media`}
                    className="absolute right-1 grid h-11 w-11 place-items-center rounded-full bg-theme/80 text-white shadow transition hover:bg-theme hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 sm:right-4"
                  >
                    <ArrowIcon direction="next" />
                  </button>
                </>
              )}
            </div>
            {activeItem.caption && (
              <figcaption className="mt-3 text-center text-sm text-white sm:text-base">
                {activeItem.caption}
              </figcaption>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
