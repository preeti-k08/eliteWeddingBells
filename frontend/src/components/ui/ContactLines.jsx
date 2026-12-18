import { Phone, MessageCircle, Smartphone } from 'lucide-react';
import { BRAND, WHATSAPP_URL } from '../../constants/brand';


/** The three client phone numbers as tappable links. */
export default function ContactLines({ className = '', showLabels = false }) {
  return (
    <ul className={`contact-lines ${className}`}>
      {BRAND.phones.map((p, i) => {
        const Icon = p.kind === 'whatsapp' ? MessageCircle : i === 2 ? Smartphone : Phone;
        const href = p.kind === 'whatsapp' ? WHATSAPP_URL : `tel:${p.tel}`;
        return (
          <li key={p.tel}>
            <a href={href} {...(p.kind === 'whatsapp' ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <Icon size={22} strokeWidth={1.7} />
              <span>{p.display}</span>
              {showLabels && <small>{p.label}</small>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
