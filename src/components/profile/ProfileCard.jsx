import { Link } from 'react-router-dom';
import { Heart, MapPin, ArrowUpRight, UserRound, X } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * One real profile from the API. Expected shape (Phase 2):
 * { id, displayName, age, city, country, education, profession, photoUrl? }
 * No photo => neutral icon. Only rendered when real data exists.
 */
export default function ProfileCard({ profile: p, onShortlist, onRemove }) {
  return (
    <article className="listing-card member-card">
      <div className="member-photo">
        <Link to={ROUTES.profile(p.id)}>
          {p.photoUrl ? <img src={p.photoUrl} alt="" className="h-full w-full object-cover" loading="lazy" /> : <div className="flex h-full items-center justify-center bg-secondary text-primary"><UserRound size={64} /></div>}
        </Link>
        {onRemove
          ? <button className="listing-save flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm hover:bg-secondary" aria-label={`Remove ${p.displayName} from shortlist`} onClick={() => onRemove(p)}><X size={16} /></button>
          : <button className="listing-save flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm hover:bg-secondary" aria-label={`Shortlist ${p.displayName}`} onClick={() => onShortlist?.(p)}><Heart size={16} /></button>}
      </div>
      <div className="listing-meta"><span className="flex items-center gap-1"><MapPin size={12} />{[p.city, p.country].filter(Boolean).join(', ')}</span></div>
      <Link to={ROUTES.profile(p.id)}><h3>{p.displayName} {p.age && <span className="font-sans text-sm text-muted-foreground">{p.age}</span>}</h3></Link>
      <p className="mb-4 text-xs text-muted-foreground">{[p.profession, p.education].filter(Boolean).join(' · ')}</p>
      <div className="listing-foot"><span className="text-muted-foreground">Seeking a life partner</span><Link to={ROUTES.profile(p.id)} className="flex items-center gap-1 text-primary">View profile <ArrowUpRight size={13} /></Link></div>
    </article>
  );
}
