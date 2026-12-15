import DashHeader from './DashHeader';
import ProfileEditForm from '../../components/profile/ProfileEditForm';

export default function EditProfile() {
  return (
    <>
      <DashHeader title="Edit profile" description="Update your details, partner preferences and privacy settings." />
      <ProfileEditForm />
    </>
  );
}
