import { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import DashHeader from './DashHeader';
import ProfileGrid from '../../components/profile/ProfileGrid';
import { matchService } from '../../services/matchService';
import { ROUTES } from '../../constants/routes';

export default function MyMatches() {
  const [profiles, setProfiles] = useState([]);
  useEffect(() => { matchService.recommended().then((r) => setProfiles(r.items)).catch(() => {}); }, []);
  return (
    <>
      <DashHeader title="My matches" description="Profiles that fit your partner preferences." />
      <ProfileGrid profiles={profiles} onShortlist={(p) => matchService.shortlist(p.id).catch(() => {})} icon={HeartHandshake} emptyTitle="No matches yet" emptyDescription="Matches based on your partner preferences will appear here." action={{ label: 'Set partner preferences', to: ROUTES.editProfile }} />
    </>
  );
}
