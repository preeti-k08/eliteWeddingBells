export default function Tabs({ tabs, value, onChange }) {
  return (
    <div role="tablist" className="mb-6 inline-flex border border-border bg-white p-1">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)} className={`px-5 py-2 text-xs font-medium transition-colors ${value === t.id ? 'bg-primary text-white' : 'text-ink-soft hover:bg-secondary'}`}>{t.label}</button>
      ))}
    </div>
  );
}
