/**
 * Numbered process list (the USWDS "process list" pattern): big step numbers
 * joined by a rule, a short heading per step, and a line or two of detail.
 * It is a real <ol>, so a screen reader announces "list, 4 items" and each
 * step's position without the visual numbers having to be read out.
 */
export default function StepList({
  steps,
  headingLevel = 3,
}: {
  steps: { title: string; body?: React.ReactNode }[];
  headingLevel?: 3 | 4;
}) {
  const H = `h${headingLevel}` as 'h3' | 'h4';
  return (
    <ol className="step-list">
      {steps.map((s) => (
        <li key={s.title} className="step-list-item">
          <H className="step-list-heading">{s.title}</H>
          {s.body && <div className="step-list-body">{s.body}</div>}
        </li>
      ))}
    </ol>
  );
}
