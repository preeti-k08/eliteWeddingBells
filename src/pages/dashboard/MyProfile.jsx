import { UserRound, PenLine } from 'lucide-react';
import DashHeader from './DashHeader';
import EmptyState from '../../components/ui/EmptyState';
import DetailSection from '../../components/profile/DetailSection';
import Button from '../../components/ui/Button';
import { SECTIONS, INITIAL_CREATOR, INITIAL_PROFILE, REVIEW_ROWS } from '../../components/profile/profileSections';
import { ROUTES } from '../../constants/routes';

export default function MyProfile() {
  const profile = null; // Phase 2: profileService.getMine()
  const p = profile || INITIAL_PROFILE;
  return (
    <>
      <DashHeader title="My profile" description="This is how your profile information is organised.">
        <Button to={ROUTES.editProfile} variant="outline"><PenLine />Edit profile</Button>
      </DashHeader>
      {!profile && <div className="mb-8"><EmptyState icon={UserRound} title="You haven't created a profile yet" description="Create your profile to start receiving matches and interests. The sections below will fill in once you do." action={{ label: 'Create profile', to: ROUTES.createProfile }} /></div>}
      <div className="space-y-6">{SECTIONS.map((s) => <DetailSection key={s.id} title={s.title} rows={REVIEW_ROWS[s.id](p, INITIAL_CREATOR)} />)}</div>
    </>
  );
}
