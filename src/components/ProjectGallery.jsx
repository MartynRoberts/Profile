import { useEffect, useRef, useState } from "react";
import { trackEvent } from "../utils/analytics";

function ArrowIcon({ direction }) {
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

export default function ProjectGallery({ media, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  const activeItem = media[activeIndex];
  const isVideo = activeItem.type === "video";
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

  function openLightbox(event) {
    openerRef.current = event.currentTarget;
    dialogRef.current.showModal();
    closeButtonRef.current.focus();
    setLightboxOpen(true);
    trackEvent("Gallery Media Enlarged", {
      project: title,
      media: activeItem.caption || `Media ${activeIndex + 1}`,
      type: activeItem.type,
    });
  }

  function handleLightboxClose() {
    setLightboxOpen(false);
    openerRef.current?.focus();
  }

  return (
    <div className="min-w-0 lg:w-[46%] lg:shrink-0 xl:w-[48%]">
      <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
        <div
          className="flex h-7 items-center gap-1.5 border-b border-slate-200 bg-white px-3"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        <div className="relative aspect-[36/25] overflow-hidden bg-slate-950">
          {isVideo && (
            <video
              key={activeItem.src}
              className="h-full w-full object-contain"
              src={activeItem.src}
              poster={activeItem.poster}
              autoPlay={!reduceMotion}
              controls={reduceMotion}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={activeItem.alt}
            />
          )}

          <button
            type="button"
            onClick={openLightbox}
            aria-label={`Enlarge ${activeItem.alt || activeItem.caption || title}`}
            aria-haspopup="dialog"
            className={`group absolute cursor-zoom-in focus-visible:outline-2 focus-visible:outline-white ${
              isVideo
                ? "right-2 top-2 rounded-full focus-visible:outline-offset-2"
                : "inset-0 w-full focus-visible:-outline-offset-4"
            }`}
          >
            {!isVideo && (
              <img
                src={activeItem.src}
                alt=""
                className="h-full w-full object-contain transition group-hover:brightness-95"
              />
            )}
            <span
              className={`block rounded-full bg-slate-950/85 px-3 py-2 text-sm font-medium text-white group-hover:bg-theme ${isVideo ? "" : "absolute right-2 top-2"}`}
            >
              Enlarge
            </span>
          </button>

          {hasMultipleItems && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label={`Show previous ${title} media`}
                className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-theme/75 text-white shadow transition hover:bg-theme hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={`Show next ${title} media`}
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-theme/75 text-white shadow transition hover:bg-theme hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
              >
                <ArrowIcon direction="next" />
              </button>
            </>
          )}
        </div>

        {activeItem.caption && (
          <figcaption className="bg-white px-3 py-2 text-sm text-slate-600">
            {activeItem.caption}
          </figcaption>
        )}
      </figure>

      {hasMultipleItems && (
        <div
          className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2"
          aria-label={`${title} media gallery`}
        >
          {media.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => selectMedia(index, "thumbnail")}
              aria-label={`Show ${item.caption || `${title} media ${index + 1}`}`}
              aria-pressed={index === activeIndex}
              className={`relative w-24 shrink-0 snap-start overflow-hidden rounded-lg border-2 bg-slate-100 shadow-sm transition hover:shadow-md hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme active:translate-y-0 active:scale-[0.97] ${
                index === activeIndex
                  ? "border-theme"
                  : "border-transparent opacity-85 hover:opacity-100 hover:border-theme/50"
              }`}
            >
              <img
                src={item.type === "video" ? item.poster : item.src}
                alt=""
                className="aspect-video w-full object-cover"
              />
              {item.type === "video" && (
                <span
                  className="absolute inset-0 grid place-items-center bg-slate-950/25 text-lg text-white"
                  aria-hidden="true"
                >
                  ▶
                </span>
              )}
            </button>
          ))}
        </div>
      )}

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

        {lightboxOpen && (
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
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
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
    </div>
  );
}
