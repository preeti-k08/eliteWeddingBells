import { useEffect, useState } from 'react';
import { UserRound, PenLine } from 'lucide-react';
import DashHeader from './DashHeader';
import EmptyState from '../../components/ui/EmptyState';
import Avatar from '../../components/ui/Avatar';
import DetailSection from '../../components/profile/DetailSection';
import Button from '../../components/ui/Button';
import { SECTIONS, INITIAL_CREATOR, INITIAL_PROFILE, REVIEW_ROWS } from '../../components/profile/profileSections';
import { profileService } from '../../services/profileService';
import { ROUTES } from '../../constants/routes';

export default function MyProfile() {
  const [mine, setMine] = useState(null);
  useEffect(() => { profileService.getMine().then(setMine).catch(() => {}); }, []);
  const p = mine?.profile || INITIAL_PROFILE;
  const c = mine?.creator || INITIAL_CREATOR;
  return (
    <>
      <DashHeader title="My profile" description="This is how your profile information is organised.">
        <Button to={ROUTES.editProfile} variant="outline"><PenLine />Edit profile</Button>
      </DashHeader>
      {!mine && <div className="mb-8"><EmptyState icon={UserRound} title="You haven't created a profile yet" description="Create your profile to start receiving matches and interests. The sections below will fill in once you do." action={{ label: 'Create profile', to: ROUTES.createProfile }} /></div>}
      {mine && (
        <div className="my-hero">
          <Avatar name={p.fullName} size={88} />
          <div><h2>{p.fullName}</h2><p>{[p.profession, [p.city, p.country].filter(Boolean).join(', ')].filter(Boolean).join(' · ')}</p></div>
        </div>
      )}
      <div className="space-y-6">{SECTIONS.map((s) => <DetailSection key={s.id} title={s.title} rows={REVIEW_ROWS[s.id](p, c)} />)}</div>
    </>
  );
}
