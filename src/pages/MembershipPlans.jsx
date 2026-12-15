import { useState } from 'react';
import { Check, TriangleAlert } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Notice from '../components/ui/Notice';
import { PLANS } from '../data/plans';

export default function MembershipPlans() {
  const [selected, setSelected] = useState(null);
  const plan = PLANS.find((p) => p.id === selected);
  return (
    <>
      <PageHeader eyebrow="MEMBERSHIP" title="Membership plans" description="Choose how you want to find your match." />
      <div className="section page-shell">
        <div className="mb-10 flex gap-3 border border-gold/50 bg-accent-100/60 p-4 text-xs text-ink-soft">
          <TriangleAlert size={18} className="shrink-0 text-gold" />
          <p><strong className="font-medium text-ink">Placeholder content.</strong> Plan names, prices, durations and features are not confirmed. Edit them in <code>src/data/plans.js</code>.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => {
            const active = selected === p.id;
            return (
              <article key={p.id} className={`flex flex-col border p-8 transition ${active ? 'border-primary bg-secondary/50 ring-1 ring-primary' : 'border-border bg-white hover:border-lavender'}`}>
                <h2 className="text-3xl">{p.name}</h2>
                <p className="mt-4 font-serif text-4xl text-muted-foreground">{p.price ?? 'Price to be confirmed'}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.duration ?? 'Duration to be confirmed'}</p>
                <ul className="my-6 flex-1 space-y-3">
                  {p.features.map((f, i) => <li key={i} className="flex gap-2.5 text-xs text-ink-soft"><Check size={15} className="shrink-0 text-primary" />{f}</li>)}
                </ul>
                <Button variant={active ? 'primary' : 'outline'} onClick={() => setSelected(active ? null : p.id)} aria-pressed={active}>{active ? 'Selected' : 'Select plan'}</Button>
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-10 max-w-xl text-center">
          {plan ? <Notice tone="success">You selected “{plan.name}”. Checkout is not available — payment processing is not part of Phase 1.</Notice> : <p className="text-xs text-muted-foreground">Select a plan to preview the selection state.</p>}
        </div>
      </div>
    </>
  );
}
