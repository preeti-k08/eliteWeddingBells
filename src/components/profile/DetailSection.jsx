import LoginPrompt from '../ui/LoginPrompt';

/** One block on the profile page. `locked` shows the login prompt instead of values. */
export default function DetailSection({ title, rows, locked }) {
  return (
    <section className="border border-border bg-white p-6">
      <h2 className="mb-4 text-3xl">{title}</h2>
      {locked ? <LoginPrompt compact title="Log in to view these details." /> : (
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-border pb-2 text-xs"><dt className="text-muted-foreground">{label}</dt><dd className="text-right font-medium">{value || '—'}</dd></div>
          ))}
        </dl>
      )}
    </section>
  );
}
