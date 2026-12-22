import ExternalLink from "./UI/ExternalLink";
import { useEffect, useRef, useState } from "react";
import { performanceAudits as transferAudits } from "../data/transferPerformance";

const devices = ["Mobile", "Desktop"];

const scoreBands = [
  { minimum: 0, range: "0–49", label: "Poor", fill: "bg-red-400" },
  { minimum: 50, range: "50–89", label: "Needs improvement", fill: "bg-amber-400" },
  { minimum: 90, range: "90–100", label: "Good", fill: "bg-theme" },
];

const metrics = [
  ["Largest Contentful Paint", "lcp"],
  ["Total Blocking Time", "tbt"],
  ["Cumulative Layout Shift", "cls"],
];

export default function TransferPerformanceChart({
  live,
  performanceAudits = transferAudits,
  caption = "Lighthouse performance across four live pages",
  methodology = "Measured on 3 December 2026 using Lighthouse 13.4.1 in Chrome, with one run per route and device preset. These are lab results. Real-user performance can vary.",
}) {
  const barsRef = useRef(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setAnimateBars(true);
        observer.disconnect();
      }
    });

    observer.observe(barsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="rounded-xl bg-theme-deep p-5 text-theme-soft sm:p-6">
      <figcaption className="font-serif text-sm font-semibold text-white">
        {caption}
      </figcaption>
      <p className="mt-2 text-sm">Performance score out of 100</p>
      <ul role="list" aria-label="Performance score bands" className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {scoreBands.map(({ label, range, fill }) => (
          <li key={label} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-2.5 rounded-full ${fill}`} />
            {range} {label}
          </li>
        ))}
      </ul>
      <ul ref={barsRef} role="list" className="mt-4 grid gap-3 md:grid-cols-2">
        {performanceAudits.map(({ name, path, scores }) => (
          <li key={path} className="only:col-span-full rounded-lg border border-theme-soft/25 bg-theme-soft/8 p-3 sm:p-4">
            <h3>
              <ExternalLink
                href={new URL(path, live).href}
                className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-soft"
              >
                {name}
              </ExternalLink>
            </h3>
            <dl className="grid gap-2">
              {devices.map((device, index) => {
                const { score } = scores[index];
                const { fill, label, minimum } = scoreBands.findLast((band) => score >= band.minimum);

                return (
                  <div key={device} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-2 text-sm">
                    <dt>{device}</dt>
                    <dd className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/15">
                        <span
                          className={`block h-full origin-left rounded-full ${fill} ${animateBars ? "score-bar-animate" : ""}`}
                          data-score-band={minimum}
                          style={{ width: `${score}%`, "--score": score }}
                        />
                      </span>
                      <span className="w-8 text-right font-serif font-semibold text-white">
                        {score}<span className="sr-only"> out of 100, {label}</span>
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
      </ul>
      <details className="mt-4 border-t border-theme-soft/25 pt-3">
        <summary className="w-fit cursor-pointer rounded-sm py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-soft">
          View load time, blocking time and layout shift
        </summary>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          {performanceAudits.map(({ name, path, scores }) => (
            <table key={path} className="only:col-span-full w-full table-fixed text-sm">
              <caption className="mb-1 text-left font-semibold text-white">{name}</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 py-2 pr-2 text-left">Metric</th>
                  <th scope="col" className="py-2 text-right">Mobile</th>
                  <th scope="col" className="py-2 text-right">Desktop</th>
                </tr>
              </thead>
              <tbody>
                {metrics.map(([label, key]) => (
                  <tr key={key} className="border-t border-theme-soft/25">
                    <th scope="row" className="py-2 pr-2 text-left font-normal">{label}</th>
                    {scores.map((result, index) => (
                      <td key={devices[index]} className="py-2 text-right font-serif text-white">{result[key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </details>
      <p className="mt-4 text-sm leading-6">
        {methodology}
      </p>
    </figure>
  );
}

