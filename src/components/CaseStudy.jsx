import { caseStudies } from "../data/caseStudies";
import {
  CaseStudyBackLink,
  CaseStudyScreenshot,
  StudyIntro,
} from "./CaseStudyUI";
import MasterSiteCaseStudy from "./MasterSiteCaseStudy";
import MiniStoreCaseStudy from "./MiniStoreCaseStudy";
import TransferDashboardCaseStudy from "./TransferDashboardCaseStudy";

function WordPressCaseStudy({ study, children }) {
  const [image] = study.images;
  return (
    <article className="wordpress">
      <header className="pt-8 sm:pt-12">
        <CaseStudyBackLink />
        <StudyIntro study={study}>
          I developed a reusable theme and plugin framework for bespoke
          small-business websites. I wanted a quicker starting point for
          development and a simpler way for clients to edit their sites.
        </StudyIntro>
      </header>
      <section>
        <h2>The problem</h2>
        <p>
          Each small business needs a website that reflects its own identity. As
          the developer, I wanted to reuse the parts that projects have in
          common. For clients, the priority was being able to update their
          content.
        </p>
      </section>
      <section>
        <h2>A reusable starting point</h2>
        <p>
          I built the framework around a WordPress theme and plugin. This gives
          me a common starting point for each build while leaving room to tailor
          the website to the business.
        </p>
        <p>
          I can reuse the Business details screen to manage the contact
          information shown on the contact page and in the footer.
        </p>
      </section>
      <section>
        <h2>Editing content</h2>
        <p>
          I simplified the editing experience so clients can focus on the
          content they need to change. For example, a client can change their
          public telephone number in Profile and save it once for both places.
        </p>
        <figure>
          <CaseStudyScreenshot
            image={image}
            sizes="(min-width: 1260px) 1120px, 90vw"
            loading="lazy"
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      </section>
      {children}
    </article>
  );
}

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
