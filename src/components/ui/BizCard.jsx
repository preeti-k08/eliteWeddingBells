import { Gem, Globe, Heart } from 'lucide-react';
import ContactLines from './ContactLines';
import { BRAND } from '../../constants/brand';

const Rings = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}><circle cx="9" cy="14" r="5.5" /><circle cx="15.5" cy="14" r="5.5" /><path d="M7 5.5l1.2-2h2.6l1.2 2M13.5 5.5" /></svg>
);
const ICONS = { rings: Rings, gem: Gem, globe: Globe, heart: Heart };

/** Mirrors the client's business card: services on purple, founder and phone numbers on lavender. */
export default function BizCard() {
  const { founder, motto } = BRAND;
  return (
    <div className="biz-card">
      <div className="biz-left">
        <ul>
          {BRAND.services.map((s) => {
            const Icon = ICONS[s.icon];
            return <li key={s.title}><Icon size={34} strokeWidth={1.5} /><span>{s.title}</span></li>;
          })}
        </ul>
      </div>
      <div className="biz-right">
        <h3>{founder.name}</h3>
        <p className="biz-title"><i />{founder.title}<i /></p>
        <ContactLines />
        <p className="biz-motto">{motto.map((m, i) => <span key={m}>{m}{i < motto.length - 1 && <b>◆</b>}</span>)}</p>
      </div>
    </div>
  );
}
