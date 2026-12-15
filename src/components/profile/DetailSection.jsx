import LoginPrompt from '../ui/LoginPrompt';

/** One block on the profile page. `locked` shows the login prompt instead of values. */
export default function DetailSection({ title, rows, locked }) {
  return (
    <section className="pd-sec">
      <h2>{title}</h2>
      {locked ? <LoginPrompt compact title="Log in to view these details." /> : (
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value || "—"}</dd></div>
          ))}
        </dl>
      )}
    </section>
  );
}
