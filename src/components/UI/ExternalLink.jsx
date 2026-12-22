export function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="inline-block size-4 shrink-0 align-[-0.125em]"
    >
      <path
        d="M11 4h5v5M16 4l-7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ExternalLink({ children, rel = "", ...props }) {
  return (
    <a {...props} target="_blank" rel={rel ? `noopener noreferrer ${rel}` : "noopener noreferrer"}>
      {children}{" "}<ExternalLinkIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
