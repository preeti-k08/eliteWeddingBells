import { TriangleAlert } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';

/** Shared layout. Edit the section text in src/data/legal.js. */
export default function LegalPage({ title, sections }) {
  return (
    <>
      <PageHeader eyebrow="LEGAL" title={title} />
      <div className="section page-shell max-w-3xl">
        <div className="mb-10 flex gap-3 border border-gold/50 bg-accent-100/60 p-4 text-xs text-ink-soft">
          <TriangleAlert size={18} className="shrink-0 text-gold" />
          <p><strong className="font-medium text-ink">For client / legal review.</strong> This page is a layout only. Do not publish until the wording has been reviewed and approved by a qualified legal professional.</p>
        </div>
        <div className="space-y-10">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 className="text-3xl">{i + 1}. {s.title}</h2>
              {s.body ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p> : <p className="mt-3 border border-dashed border-border p-4 text-xs text-muted-foreground">Editable content — approved text for “{s.title}” to be added.</p>}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
