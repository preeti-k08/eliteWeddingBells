import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import { ROUTES } from '../../constants/routes';

const STATUS = { pending: 'bg-accent-100 text-accent-600', accepted: 'bg-green-50 text-green-800', declined: 'bg-red-50 text-red-800' };

/**
 * One interest record from the API (Phase 2): { id, profileName, status, sentAt }.
 * Received interests get Accept / Decline; sent interests only show status.
 */
export default function InterestRow({ interest, direction, onRespond }) {
  return (
    <div className="record-row">
      <div className="flex items-center gap-4"><Avatar name={interest.profileName} size={48} /><div><p className="font-medium">{interest.profileId ? <Link to={ROUTES.profile(interest.profileId)} className="hover:text-primary">{interest.profileName}</Link> : interest.profileName}</p><small>{direction === 'received' ? 'Received' : 'Sent'} {interest.sentAt}</small></div></div>
      <div className="flex items-center gap-3">
        <span className={`px-2.5 py-1 text-[12px] uppercase tracking-wider ${STATUS[interest.status]}`}>{interest.status}</span>
        {direction === 'received' && interest.status === 'pending' && (
          <><Button size="sm" onClick={() => onRespond?.(interest, 'accepted')}><Check />Accept</Button><Button size="sm" variant="outline" onClick={() => onRespond?.(interest, 'declined')}><X />Decline</Button></>
        )}
      </div>
    </div>
  );
}
