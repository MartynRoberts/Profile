import { caseStudies } from "../data/caseStudies";
import { CaseStudyBackLink } from "./CaseStudyUI";
import MasterSiteCaseStudy from "./MasterSiteCaseStudy";
import MiniStoreCaseStudy from "./MiniStoreCaseStudy";
import TransferDashboardCaseStudy from "./TransferDashboardCaseStudy";

const layouts = {
  "master-site": MasterSiteCaseStudy,
  ministore: MiniStoreCaseStudy,
  "transfer-dashboard": TransferDashboardCaseStudy,
};

function CaseStudyNavigation({ study }) {
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <nav
      aria-label="Case studies"
      className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-slate-200 pt-6"
    >
      <CaseStudyBackLink />
      <a
        href={next.path}
        className="group flex min-w-0 items-center gap-3 rounded-sm py-2 text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark sm:gap-4"
      >
        <img
          src={next.preview.thumbnail}
          alt=""
          width="320"
          height="220"
          loading="lazy"
          decoding="async"
          className="h-auto w-16 shrink-0 border border-slate-200 bg-slate-50 sm:w-24"
        />
        <span>
          <span className="block font-serif text-xs uppercase text-theme-dark">
            {next.preview.classification}
          </span>
          <span className="mt-1 block font-semibold group-hover:underline underline-offset-4">
            <span className="sr-only">Next case study: </span>{next.title}
          </span>
        </span>
        <span aria-hidden="true" className="ml-auto shrink-0 text-theme-dark">→</span>
      </a>
    </nav>
  );
}

export default function CaseStudy({ study }) {
  const Layout = layouts[study.slug];

  return (
    <Layout study={study}>
      <CaseStudyNavigation study={study} />
    </Layout>
  );
}
