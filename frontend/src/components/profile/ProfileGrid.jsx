import { Users } from 'lucide-react';
import ProfileCard from './ProfileCard';
import EmptyState from '../ui/EmptyState';

export default function ProfileGrid({ profiles = [], emptyTitle = 'No profiles available yet', emptyDescription, action, icon = Users, onRemove, onShortlist }) {
  if (!profiles.length) return <EmptyState icon={icon} title={emptyTitle} description={emptyDescription} action={action} />;
  return <div className="pcard-grid">{profiles.map((p) => <ProfileCard key={p.id} profile={p} onRemove={onRemove} onShortlist={onShortlist} />)}</div>;
}
