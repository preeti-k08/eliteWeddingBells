import { Link } from 'react-router-dom';
import { Heart, MapPin, Briefcase, GraduationCap, ArrowRight, X } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { ROUTES } from '../../constants/routes';

/**
 * One profile from the API. Expected shape (Phase 2):
 * { id, displayName, age, city, state, country, education, profession, religion, community, photoUrl? }
 * No photo => avatar. Every card has the same structure so a grid always lines up.
 */
export default function ProfileCard({ profile: p, onShortlist, onRemove }) {
  const place = [p.city, p.state].filter(Boolean).join(', ') || p.country;
  const tags = [p.religion, p.community].filter(Boolean);
  return (
    <article className="pcard">
      <div className="pcard-top">
        <Link to={ROUTES.profile(p.id)} className="pcard-photo" aria-label={`View ${p.displayName}'s profile`}>
          {p.photoUrl ? <img src={p.photoUrl} alt="" loading="lazy" /> : <Avatar name={p.displayName} size={112} />}
        </Link>
        {p.age && <span className="pcard-age">{p.age} yrs</span>}
        {onRemove
          ? <button type="button" className="pcard-save" aria-label={`Remove ${p.displayName} from shortlist`} onClick={() => onRemove(p)}><X size={17} /></button>
          : <button type="button" className="pcard-save" aria-label={`Shortlist ${p.displayName}`} onClick={() => onShortlist?.(p)}><Heart size={17} /></button>}
      </div>
      <div className="pcard-body">
        <h3 className="pcard-name"><Link to={ROUTES.profile(p.id)}>{p.displayName}</Link></h3>
        <ul className="pcard-facts">
          {place && <li><MapPin size={16} /><span>{place}</span></li>}
          {p.profession && <li><Briefcase size={16} /><span>{p.profession}</span></li>}
          {p.education && <li><GraduationCap size={16} /><span>{p.education}</span></li>}
        </ul>
        <div className="pcard-tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
      <Link to={ROUTES.profile(p.id)} className="pcard-cta">View profile <ArrowRight size={16} /></Link>
    </article>
  );
}
