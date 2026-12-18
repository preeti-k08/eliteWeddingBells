import { useState } from 'react';
import { UserRound, Mail, KeyRound, Bell, ShieldCheck, TriangleAlert, Check } from 'lucide-react';
import DashHeader from './DashHeader';
import { Input, PasswordInput, Select, Checkbox } from '../../components/ui/FormControls';
import PhotoUpload from '../../components/ui/PhotoUpload';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { useForm, rules } from '../../hooks/useForm';
import { useAuth } from '../../context/AuthContext';
import { PROFILE_VISIBILITY, CONTACT_VISIBILITY } from '../../data/options';

/** One settings block with its own Save button. Frontend only: validates, nothing is stored. */
function Card({ icon: Icon, title, hint, onSave, children, saveLabel = 'Save changes', tone }) {
  const [saved, setSaved] = useState(false);
  return (
    <form noValidate className={`set-card${tone ? ` set-${tone}` : ''}`} onSubmit={(e) => { e.preventDefault(); setSaved(onSave ? onSave() !== false : true); }}>
      <header><Icon size={20} strokeWidth={1.7} /><div><h2>{title}</h2>{hint && <p>{hint}</p>}</div></header>
      <div className="set-body">{children}</div>
      <footer>
        <Button type="submit" size="sm">{saveLabel}</Button>
        {saved && <span className="set-ok"><Check size={15} />Saved (preview only)</span>}
      </footer>
    </form>
  );
}

function ProfileCard({ user }) {
  const [photo, setPhoto] = useState(null);
  const form = useForm({ name: user?.displayName || '' }, (v) => ({ name: rules.required(v.name, 'Name') }));
  return (
    <Card icon={UserRound} title="Profile photo & name" hint="How you appear to other members." onSave={() => form.check()}>
      <PhotoUpload compact value={photo} onChange={setPhoto} label="Profile photo" />
      <Input label="Display name" name="name" value={form.values.name} onChange={form.handleChange} error={form.errors.name} required />
    </Card>
  );
}

function ContactCard({ user }) {
  const form = useForm({ email: user?.email || '', phone: user?.phone || '' }, (v) => ({ email: rules.email(v.email), phone: rules.phone(v.phone) }));
  const { values: v, errors: e, handleChange: h } = form;
  return (
    <Card icon={Mail} title="Email & mobile" hint="We use these to sign you in and send updates." onSave={() => form.check()}>
      <Input label="Email address" name="email" type="email" value={v.email} onChange={h} error={e.email} required />
      <Input label="Mobile number" name="phone" type="tel" value={v.phone} onChange={h} error={e.phone} required />
    </Card>
  );
}

function PasswordCard() {
  const form = useForm({ current: '', password: '', confirm: '' }, (v) => ({
    current: rules.required(v.current, 'Current password'), password: rules.minLength(v.password, 8, 'New password'),
    confirm: v.confirm !== v.password ? 'Passwords do not match.' : rules.required(v.confirm, 'Confirm password'),
  }));
  const { values: v, errors: e, handleChange: h } = form;
  return (
    <Card icon={KeyRound} title="Change password" hint="Use at least 8 characters." onSave={() => form.check()} saveLabel="Update password">
      <PasswordInput label="Current password" name="current" value={v.current} onChange={h} error={e.current} />
      <div className="set-two">
        <PasswordInput label="New password" name="password" value={v.password} onChange={h} error={e.password} />
        <PasswordInput label="Confirm new password" name="confirm" value={v.confirm} onChange={h} error={e.confirm} />
      </div>
    </Card>
  );
}

function NotifyCard() {
  const form = useForm({ interests: true, matches: true, whatsapp: false, news: false });
  const { values: v, handleChange: h } = form;
  return (
    <Card icon={Bell} title="Notifications" hint="Choose what we contact you about." saveLabel="Save preferences">
      <Checkbox name="interests" checked={v.interests} onChange={h} label="New interests and replies" />
      <Checkbox name="matches" checked={v.matches} onChange={h} label="Weekly recommended matches" />
      <Checkbox name="whatsapp" checked={v.whatsapp} onChange={h} label="Updates on WhatsApp" />
      <Checkbox name="news" checked={v.news} onChange={h} label="Offers and news from Elite Wedding Bells" />
    </Card>
  );
}

function PrivacyCard() {
  const form = useForm({ visibility: 'members', contact: 'accepted' });
  const { values: v, handleChange: h } = form;
  return (
    <Card icon={ShieldCheck} title="Privacy" hint="You decide who sees what." saveLabel="Save privacy">
      <Select label="Who can see my profile" name="visibility" options={PROFILE_VISIBILITY} value={v.visibility} onChange={h} />
      <Select label="Who can see my contact details" name="contact" options={CONTACT_VISIBILITY} value={v.contact} onChange={h} />
    </Card>
  );
}

function DangerCard() {
  const [modal, setModal] = useState('');
  return (
    <section className="set-card set-danger">
      <header><TriangleAlert size={20} strokeWidth={1.7} /><div><h2>Account</h2><p>Pause or permanently remove your account.</p></div></header>
      <div className="set-body set-actions">
        <Button variant="outline" onClick={() => setModal('deactivate')}>Deactivate profile</Button>
        <Button variant="outline" className="set-delete" onClick={() => setModal('delete')}>Delete account</Button>
      </div>
      <Modal open={Boolean(modal)} onClose={() => setModal('')} title={modal === 'delete' ? 'Delete account?' : 'Deactivate profile?'}>
        <p className="mb-5">{modal === 'delete' ? 'This will permanently remove your account and profile.' : 'Your profile will be hidden from search until you reactivate it.'} In this preview nothing is changed because the backend is not connected yet.</p>
        <Button onClick={() => setModal('')}>Got it</Button>
      </Modal>
    </section>
  );
}

export default function AccountSettings() {
  const { user } = useAuth();
  return (
    <div className="set">
      <DashHeader title="Account settings" description="Manage your photo, contact details, password and privacy." />
      <div className="set-grid">
        <ProfileCard user={user} />
        <ContactCard user={user} />
        <PasswordCard />
        <PrivacyCard />
        <NotifyCard />
        <DangerCard />
      </div>
      <p className="set-note">Phase 1 preview: changes are validated in your browser but not saved, because the backend is not connected yet.</p>
    </div>
  );
}
