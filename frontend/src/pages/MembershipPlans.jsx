import { useState } from 'react';
import { Check, Crown, Info } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Notice from '../components/ui/Notice';
import { PLANS } from '../data/plans';
import { useAuth } from '../context/AuthContext';

export default function MembershipPlans() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);
  const plan = PLANS.find((p) => p.id === selected);
  const current = user ? 'free' : null;
  return (
    <>
      <PageHeader eyebrow="MEMBERSHIP" title="Membership plans" description="Choose how you want to find your match." />
      <div className="section page-shell">
        <div className="plans-note"><Info size={18} /><p><strong>Sample plans.</strong> Names, prices and features below are sample content for preview. Final plans will be confirmed by Elite Wedding Bells.</p></div>
        <div className="plans-grid">
          {PLANS.map((p) => {
            const active = selected === p.id;
            return (
              <article key={p.id} className={`plan-card${p.popular ? ' plan-popular' : ''}${active ? ' plan-active' : ''}`}>
                {p.popular && <span className="plan-badge"><Crown size={14} /> Most popular</span>}
                {current === p.id && <span className="plan-badge plan-current">Your current plan</span>}
                <h2>{p.name}</h2>
                <p className="plan-tag">{p.tagline}</p>
                <p className="plan-price">{p.price ?? 'Price to be confirmed'}</p>
                <p className="plan-duration">{p.duration ?? 'Duration to be confirmed'}</p>
                <ul>
                  {p.features.map((f, i) => <li key={i}><Check size={16} />{f}</li>)}
                </ul>
                <Button variant={p.popular || active ? 'primary' : 'outline'} size="lg" onClick={() => setSelected(active ? null : p.id)} aria-pressed={active}>
                  {active ? 'Selected' : p.free ? 'Start for free' : 'Select plan'}
                </Button>
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-8 max-w-xl text-center">
          {plan
            ? <Notice tone="success">{plan.free ? 'You chose the Free plan. Register to get started.' : `You selected “${plan.name}”. Checkout is not available yet — payment processing is not part of Phase 1.`}</Notice>
            : <p className="text-muted-foreground" style={{ fontSize: 15 }}>Select a plan to preview the selection state.</p>}
        </div>
      </div>
    </>
  );
}
