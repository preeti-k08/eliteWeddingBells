import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import DashHeader from './DashHeader';
import ProfileGrid from '../../components/profile/ProfileGrid';
import { matchService } from '../../services/matchService';
import { ROUTES } from '../../constants/routes';

export default function Shortlisted() {
  const [profiles, setProfiles] = useState([]);
  useEffect(() => { matchService.shortlisted().then((r) => setProfiles(r.items)).catch(() => {}); }, []);
  // Phase 2: also call matchService.unshortlist(profile.id)
  const remove = (p) => setProfiles((list) => list.filter((x) => x.id !== p.id));
  return (
    <>
      <DashHeader title="Shortlisted profiles" description="Profiles you have saved to review later." />
      <ProfileGrid profiles={profiles} onRemove={remove} icon={Bookmark} emptyTitle="No shortlisted profiles" emptyDescription="Use the heart on any profile to save it here. You can remove profiles from your shortlist at any time." action={{ label: 'Find a match', to: ROUTES.browse }} />
    </>
  );
}
