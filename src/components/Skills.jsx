const groups = {
  Frontend: "HTML, CSS, Sass, JavaScript, TypeScript, React, Next.js, jQuery, Tailwind CSS",
  WordPress: "PHP, MySQL, custom themes and plugins",
  Architecture: "Shared templates, reusable components, event-driven development, Node.js, Express",
  "Data and visualisation": "PostgreSQL, Prisma, Recharts",
  "E-commerce and integrations": "Inventory and fulfilment, Google Analytics, personalisation, New Relic",
  "Development tools": "Git, GitHub Actions, Docker, npm, Storybook, Postman, Jest, Testing Library, Playwright",
};

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      <dl>
        {Object.entries(groups).map(([group, skills]) => (
          <div key={group}><dt>{group}</dt><dd>{skills}</dd></div>
        ))}
      </dl>
    </section>
  );
}
