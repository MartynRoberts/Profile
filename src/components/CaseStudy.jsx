import { caseStudies } from "../data/caseStudies";
import { CaseStudyBackLink } from "./CaseStudyUI";
import MasterSiteCaseStudy from "./MasterSiteCaseStudy";
import MiniStoreCaseStudy from "./MiniStoreCaseStudy";
import TransferDashboardCaseStudy from "./TransferDashboardCaseStudy";
import WordPressCaseStudy from "./WordPressCaseStudy";

const layouts = {
  "custom-wordpress-framework": WordPressCaseStudy,
  "master-site": MasterSiteCaseStudy,
  ministore: MiniStoreCaseStudy,
  "transfer-dashboard": TransferDashboardCaseStudy,
};

function CaseStudyNavigation({ study }) {
  const next =
    caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <nav aria-label="Case studies" className="study-nav">
      <CaseStudyBackLink />
      <a href={next.path}>
        Next project · {next.title} <span className="case-arrow" aria-hidden="true">→</span>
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
