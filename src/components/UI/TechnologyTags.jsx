export default function TechnologyTags({ stack }) {
  return (
    <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
      {stack.map((technology) => (
        <li
          key={technology}
          className="rounded-md border border-slate-300 px-2.5 py-1 font-serif text-xs"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}
