const pipelineIcons = {
  brief: "M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h5",
  settings:
    "M9 3H7q-2 0-2 2v4l-2 3 2 3v4q0 2 2 2h2 M15 3h2q2 0 2 2v4l2 3-2 3v4q0 2-2 2h-2",
  validation: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6",
  database:
    "M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3ZM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  layers:
    "m12 2 10 5-10 5L2 7l10-5Zm-6 7-4 3 10 5 10-5-4-3M6 14l-4 3 10 5 10-5-4-3",
  window:
    "M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 5h20",
};

export default function ProcessSteps({ stages, wide = false }) {
  const columns = wide ? "md:grid-cols-4" : "xl:grid-cols-4";
  const arrow = wide
    ? "md:left-full md:top-1/2 md:ml-1 md:mt-0 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
    : "xl:left-full xl:top-1/2 xl:ml-1 xl:mt-0 xl:translate-x-0 xl:-translate-y-1/2 xl:rotate-0";

  return (
    <ol role="list" className={`grid gap-6 ${columns}`}>
      {stages.map(([title, detail, icon], index) => (
        <li
          key={title}
          className="relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-theme-soft/25 bg-theme-soft/8 px-1.5 py-3 text-center"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={pipelineIcons[icon]} />
          </svg>
          <span className={wide ? "text-base" : "text-sm leading-5 xl:text-xs"}>
            <span className="block text-white">{title}</span>
            {detail}
          </span>
          {index < stages.length - 1 && (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`absolute left-1/2 top-full mt-1 size-4 -translate-x-1/2 rotate-90 ${arrow}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h17m-6-6 6 6-6 6" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
