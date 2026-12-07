import GalleryViewer, { ArrowIcon, GalleryZoomIcon } from "./GalleryViewer";

export default function ProjectGallery({ media, title }) {
  return (
    <GalleryViewer media={media} title={title} preview={ProjectGalleryPreview} />
  );
}

function ProjectGalleryPreview({
  media, title, activeIndex, activeItem, reduceMotion,
  showPrevious, showNext, selectMedia, openLightbox,
}) {
  const isVideo = activeItem.type === "video";
  const hasMultipleItems = media.length > 1;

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
            <GalleryZoomIcon className={isVideo ? "" : "absolute right-2 top-2"} />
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
    </div>
  );
}
