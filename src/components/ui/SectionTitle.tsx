export function SectionTitle({
  title,
  id,
  meta,
}: {
  title: string;
  id: string;
  meta?: string;
}) {
  return (
    <div className="section-title">
      <h2 id={id}>{title}</h2>
      {meta ? <p className="section-title__meta">{meta}</p> : null}
      <span className="section-title__line" aria-hidden="true" />
    </div>
  );
}
