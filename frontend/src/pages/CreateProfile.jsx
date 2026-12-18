import PageHeader from '../components/ui/PageHeader';
import ProfileWizard from '../components/profile/ProfileWizard';

export default function CreateProfile() {
  return (
    <>
      <PageHeader compact eyebrow="GET STARTED" title="Create a matrimonial profile" description="Complete each step, review your details and submit. You can refine your profile at any time." />
      <ProfileWizard />
    </>
  );
}
