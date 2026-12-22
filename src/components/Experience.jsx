import { roles } from "../data/roles";
import { caseStudies } from "../data/caseStudies";

const month = new Intl.DateTimeFormat("en-GB", {
  month: "short", year: "numeric", timeZone: "UTC",
});

function Month({ value }) {
  return <time dateTime={value}>{month.format(new Date(value))}</time>;
}

function Role({ role, earlier = false }) {
  const { title, company, start, end, location, summary, achievements, projects } = role;
  const list = <ul>{achievements.map(text => <li key={text}>{text}</li>)}</ul>;
  return (
    <article id={role.id}>
      <header>
        <h3>{title} · {company}</h3>
        <p><Month value={start} /> – {end ? <Month value={end} /> : "Present"}</p>
      </header>
      {location && <p className="context">{location}</p>}
      <p>{summary}</p>
      {projects.length > 0 && (
        <div className="actions">
          {projects.map(slug => {
            const project = caseStudies.find(item => item.slug === slug);
            return <a key={slug} href={project.path}>{project.title}</a>;
          })}
        </div>
      )}
      {achievements.length > 0 && (earlier ? list : (
        <details>
          <summary>View achievements<span className="sr-only"> at {company}</span></summary>
          <div>{list}</div>
        </details>
      ))}
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <h2>Professional experience</h2>
      {roles.slice(0, 4).map(role => <Role key={role.id} role={role} />)}
      <details>
        <summary>Earlier experience</summary>
        <div>
          {roles.slice(4).map(role => <Role key={role.id} role={role} earlier />)}
        </div>
      </details>
    </section>
  );
}
