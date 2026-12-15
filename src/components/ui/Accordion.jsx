import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={it.q} className="border border-border bg-white">
          <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {it.q}<ChevronDown size={17} className={`shrink-0 text-primary transition-transform ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-xs leading-relaxed text-ink-soft">{it.a}</p>}
        </div>
      ))}
    </div>
  );
}
