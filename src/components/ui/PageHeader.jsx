export default function PageHeader({ eyebrow, title, description, compact = true, children }) {
  return (
    <section className={`page-title${compact ? " page-title-compact" : ""}`}>
      <div className="page-shell">
        {eyebrow && <span className="eyebrow text-primary">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </section>
  );
}
