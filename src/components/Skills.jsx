import {
  siCss,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJest,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siSass,
  siStorybook,
  siTailwindcss,
  siTestinglibrary,
  siTypescript,
} from "simple-icons";
import { H2, H3 } from "./UI/Header";
import Section from "./UI/Section";
import playwrightLogo from "../assets/technology_logos/playwright.svg";
import vscodeLogo from "../assets/technology_logos/vscode.svg";

const technologyIcons = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  SASS: siSass,
  CSS: siCss,
  HTML: siHtml5,
  "Node.js": siNodedotjs,
  Express: siExpress,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Actions": siGithubactions,
  Storybook: siStorybook,
  Recharts: {
    hex: "22B5BF",
    path: "M2 3h2v17h18v2H2ZM6 15l5-5 4 3 6-7 1.5 1.3L15.3 16l-4.2-3.2-3.7 3.7Z",
  },
  Postman: siPostman,
  NPM: siNpm,
  Docker: siDocker,
  Jest: siJest,
  "React Testing Library": siTestinglibrary,
};

const imageLogos = { "VS Code": vscodeLogo, Playwright: playwrightLogo };

const skillGroups = [
  {
    title: "Front-end",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Storybook",
      "Recharts",
      "SASS",
      "CSS",
      "HTML",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    title: "Tools",
    skills: [
      "VS Code",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Postman",
      "NPM",
      "Docker",
    ],
  },
  {
    title: "Testing",
    skills: [
      "Jest",
      "React Testing Library",
      "Playwright",
    ],
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <div className="mb-12">
        <H2 className="mb-12">Skills</H2>

        <p className="text-lg leading-8 text-slate-600">
          A practical mix of front-end technologies, development tools, testing
          experience and backend fundamentals used to build clean, responsive
          and maintainable web experiences.
        </p>
      </div>

      <div className="grid sm:gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="relative border-b border-slate-200 py-6 transition sm:rounded-xl sm:border sm:p-6"
          >
            <H3 className="mb-5 text">{group.title}</H3>

            <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="group flex min-w-0 flex-col items-center text-center text-sm"
                >
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                    {technologyIcons[skill] ? (
                      <svg
                        role="img"
                        aria-label={`${skill} logo`}
                        viewBox="0 0 24 24"
                        className="h-full w-full fill-theme transition-colors duration-200 group-hover:fill-[var(--official-colour)]"
                        style={{
                          "--official-colour": `#${technologyIcons[skill].hex}`,
                        }}
                      >
                        <path d={technologyIcons[skill].path} />
                      </svg>
                    ) : (
                      <img
                        src={imageLogos[skill]}
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                        alt={`${skill} logo`}
                        className="skill-logo h-full w-full object-contain transition duration-200 group-hover:filter-none"
                      />
                    )}
                  </span>
                  <span className="mt-2 w-full text-sm font-light leading-tight">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
