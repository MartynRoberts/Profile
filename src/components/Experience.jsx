import TechnologyTags from "./UI/TechnologyTags";
import logoMap from "../data/brandLogos";
import { H2 } from "./UI/Header";
import Section from "./UI/Section";
import { caseStudyAction } from "../data/caseStudies";

const roles = [
  {
    logo: "logo_jd.jpg",
    logoCompany: "JD Outdoor",
    title: "Senior Front End Developer",
    company: "GO Outdoors",
    caseStudyPath: "/projects/master-site",
    dates: "July 2023 – April 2026",
    duration: "2 yrs 10 mos",
    location: "Bury (hybrid)",
    summary: [
      "Worked within the JD Outdoor development team, delivering scalable e-commerce solutions across seven retail brands, with a focus on frontend architecture, maintainability and reusable functionality.",
      "My most significant achievement was designing and developing the Master Site framework, which consolidated seven independently maintained e-commerce codebases into a shared frontend architecture. This enabled common functionality to be developed centrally while retaining individual brand identities through configurable components, theming and template overrides.",
      "I also contributed to the development of an in-store kiosk application, helping to bridge the gap between online and physical retail experiences.",
    ],
    details: [
      "Designed and developed a shared frontend architecture supporting seven retail brands.",
      "Centralised reusable templates, components and core e-commerce functionality.",
      "Standardised frontend development and build processes across multiple storefronts.",
      "Contributed to the development of omnichannel retail applications.",
    ],
    technologies: ["JavaScript", "jQuery", "Sass", "Smarty", "HTML", "Git"],
  },
  {
    logo: "logo_blacks.jpg",
    title: "Front End Web Developer",
    company: "Blacks Outdoor Retail",
    dates: "August 2016 – July 2023",
    duration: "7 yrs",
    location: "Bury (hybrid)",
    summary: [
      "Developed and maintained the Blacks e-commerce platform alongside my responsibilities for Ultimate Outdoors, with an increasing focus on reusable software solutions, third-party integrations and production reliability.",
      "Implemented customer-facing functionality throughout the shopping journey, including a location-aware stock checker that connected online product information with physical store inventory. The implementation combined geolocation, product variations, inventory availability, customer preferences and fulfilment logic within a single interface.",
      "As the number of analytics, marketing and personalisation integrations grew, I designed and implemented an event-driven architecture that separated core website functionality from vendor-specific tracking logic. This provided a standardised, extensible approach to integrating third-party services.",
      "I also extended our New Relic monitoring implementation to identify application-specific failures that conventional JavaScript error reporting would not necessarily detect, including missing inventory information and product configuration issues.",
    ],
    details: [
      "Developed a location-aware store stock checker integrating online and physical retail experiences.",
      "Implemented complex inventory, product variation and fulfilment logic.",
      "Designed and implemented a reusable event-driven architecture using the publish–subscribe pattern.",
      "Developed integrations with analytics, marketing and personalisation platforms.",
      "Implemented safeguards to prevent duplicate purchase tracking.",
      "Extended frontend monitoring to identify commercially significant application failures.",
      "Collaborated with the Conversion Manager to develop website enhancements and experiments using Monetate.",
    ],
    technologies: [
      "JavaScript",
      "jQuery",
      "Sass",
      "Smarty",
      "New Relic",
      "Google Analytics",
      "Monetate",
      "RedEye",
      "Git",
    ],
  },
  {
    logo: "logo_ultimate_outdoors.jpg",
    title: "Front End Web Developer",
    company: "Ultimate Outdoors",
    dates: "October 2014 – August 2016",
    duration: "1 yrs 11 mos",
    location: "Bury (hybrid)",
    summary: [
      "Responsible for the ongoing development and maintenance of the Ultimate Outdoors e-commerce website, combining application development, creative design and digital marketing to support the retailer's online operations.",
      "Alongside application development, I designed and built responsive HTML marketing emails, landing pages and promotional content, combining creative and technical skills to support the brand's digital marketing activity.",
    ],
    details: [
      "Designed and built responsive HTML marketing emails.",
      "Developed responsive landing pages and promotional content.",
      "Expanded my responsibilities to support additional brands within the JD Outdoor division.",
    ],
    technologies: [
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "Sass",
      "Smarty",
      "HTML Email",
      "Git",
    ],
  },
  {
    logo: "logo_bank.png",
    title: "Front-End Web Developer",
    company: "BANK Fashion",
    dates: "Nov 2013 - Oct 2014",
    duration: "1 yr",
    location: "Bury",
    details: [
      "Produced responsive landing pages for the BANK Fashion retail website.",
      "Worked alongside a graphic design team to create visually appealing web content.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery"],
  },
  {
    logo: "logo_web_designer.png",
    title: "Web Designer & Developer",
    company: "Self-employed",
    dates: "Jul 2011 - Nov 2013",
    duration: "2 yrs 5 mos",
    location: "Ramsbottom",
    details: [
      "Provided web design and development services to various clients both independently and alongside a graphic designer.",
      "Developed websites for a number of small businesses both in the UK and New Zealand.",
    ],
    technologies: [
      "Wordpress",
      "HTML",
      "CSS",
      "JavaScript",
      "jQuery",
      "PHP",
      "MySQL",
    ],
  },
  {
    logo: "logo_xsortal.jpg",
    title: "Web Content Editor",
    company: "Xsortal Ltd",
    dates: "Feb 2008 - Jul 2011",
    duration: "3 yrs 6 mos",
    location: "Manchester",
    details: [
      "Worked for a small startup in a team that was manually scraping data to produce a directory of data aimed at UK businesses.",
    ],
  },
  {
    logo: "logo_itv.jpg",
    title: "Data Administrator",
    company: "ITV",
    dates: "Dec 2005 - Feb 2008",
    duration: "2 yrs 3 mos",
    location: "Manchester",
    details: [
      "Primarily respsonsible for maintaining digital records of media produced by the creative team.",
      "A secondary role of scheduling interstitial segments between the ads and the kids programs.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience">
      <div className="mx-auto max-w-6xl">
        <H2 className="mb-12">Experience</H2>

        <ul className="relative sm:space-y-6">
          {roles.map((role) => (
            <li
              key={`${role.company}-${role.dates}`}
              className="relative border-b border-slate-200 py-6 transition sm:rounded-xl sm:border sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                <img
                  src={logoMap[role.logo]}
                  width="48"
                  height="48"
                  loading="lazy"
                  decoding="async"
                  alt={`${role.logoCompany ?? role.company} logo`}
                  className="h-12 w-12 shrink-0 rounded-full sm:self-start"
                />

                <div>
                  <h3 className="mb-2 text-xl font-bold leading-tight">
                    {role.title}
                  </h3>
                  <p className="text-slate-700 text-lg">
                    {role.company}
                    {role.location && (
                      <span className="text-slate-500"> · {role.location}</span>
                    )}
                  </p>
                  <p className="my-6 text-md font-medium">
                    {role.dates} · {role.duration}
                  </p>
                  {role.summary && (
                    <>
                      <div className="mt-6 max-w-prose space-y-4 text-slate-600">
                        {role.summary.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                      <h4 className="mt-6 mb-2 font-bold">Key achievements</h4>
                    </>
                  )}
                  <ul className="space-y-2 pl-5">
                    {role.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-md list-disc text-slate-600"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                  {role.caseStudyPath && (
                    <a
                      href={role.caseStudyPath}
                      className={`mt-6 ${caseStudyAction}`}
                    >
                      View Master Site case study
                    </a>
                  )}
                  {role.summary && role.technologies && (
                    <h4 className="mt-6 font-bold">Core technologies</h4>
                  )}
                  {role.technologies && (
                    <TechnologyTags stack={role.technologies} />
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
