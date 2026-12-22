export interface ProjectSummaryItem {
  label: string;
  value: string;
}

export interface ProjectSummaryProps {
  items: readonly [ProjectSummaryItem, ProjectSummaryItem, ProjectSummaryItem];
  className?: string;
}

export function ProjectSummary({ items, className }: ProjectSummaryProps) {
  return (
    <dl className={className ? `project-summary ${className}` : "project-summary"}>
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
