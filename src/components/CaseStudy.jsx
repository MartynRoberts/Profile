import { caseStudies } from "../data/caseStudies";
import MasterSiteCaseStudy from "./MasterSiteCaseStudy";
import MiniStoreCaseStudy from "./MiniStoreCaseStudy";
import TransferDashboardCaseStudy from "./TransferDashboardCaseStudy";

const textLink =
  "rounded-sm font-semibold text-theme-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-dark";

const layouts = {
  "master-site": MasterSiteCaseStudy,
  ministore: MiniStoreCaseStudy,
  "transfer-dashboard": TransferDashboardCaseStudy,
};

function CaseStudyNavigation({ study }) {
  return (
    <nav
      aria-label="Case studies"
      className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6"
    >
      <a className={textLink} href="/#projects">
        Back to projects
      </a>
      {caseStudies
        .filter((other) => other !== study)
        .map((other) => (
          <a key={other.slug} className={textLink} href={other.path}>
            {other.title}
          </a>
        ))}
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
