import { HeartHandshake } from 'lucide-react';
import DashHeader from './DashHeader';
import ProfileGrid from '../../components/profile/ProfileGrid';
import { ROUTES } from '../../constants/routes';

export default function MyMatches() {
  return (
    <>
      <DashHeader title="My matches" description="Profiles that fit your partner preferences." />
      <ProfileGrid icon={HeartHandshake} emptyTitle="No matches yet" emptyDescription="Matches based on your partner preferences will appear here." action={{ label: 'Set partner preferences', to: ROUTES.editProfile }} />
    </>
  );
}
