import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Heart, HeartHandshake, Flag } from 'lucide-react';
import Avatar from '../components/ui/Avatar';
import { profileService } from '../services/profileService';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Notice from '../components/ui/Notice';
import LoginPrompt from '../components/ui/LoginPrompt';
import DetailSection from '../components/profile/DetailSection';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

/**
 * Reusable profile layout. Phase 2: load with profileService.getById(id) and set `p`.
 * Until then every value is empty and renders as "—". No fictional person is shown.
 */
export default function ProfileDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const locked = !isAuthenticated;
  const [shortlisted, setShortlisted] = useState(false);
  const [interest, setInterest] = useState(false);
  const [needLogin, setNeedLogin] = useState(false);
  const [p, setP] = useState({});
  useEffect(() => { profileService.getById(id).then((r) => setP(r || {})).catch(() => setP({})); }, [id]);

  const guard = (fn) => () => (locked ? setNeedLogin(true) : fn());

  const sections = [
    { title: 'Basic information', open: true, rows: [['Age', p.age], ['Height', p.height], ['Marital status', p.maritalStatus], ['Mother tongue', p.motherTongue], ['Religion', p.religion], ['Community', p.community], ['Diet', p.diet]] },
    { title: 'Location', open: true, rows: [['Country', p.country], ['State / region', p.state], ['City', p.city]] },
    { title: 'Education & career', rows: [['Education', p.education], ['Institution', p.institution], ['Profession', p.profession], ['Employer', p.employer], ['Annual income', p.income]] },
    { title: 'Family details', rows: [['Family type', p.familyType], ['Father', p.father], ['Mother', p.mother], ['Siblings', p.siblings]] },
    { title: 'Partner preferences', rows: [['Age range', p.prefAge], ['Religion', p.prefReligion], ['Community', p.prefCommunity], ['Education', p.prefEducation], ['Location', p.prefLocation]] },
  ];

  return (
    <div className="section page-shell">
      {!p.displayName && <Notice className="mb-8">This is the profile layout for profile <span className="font-medium">#{id}</span>. It is empty because no real profile data is connected yet.</Notice>}
      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="border border-border bg-white">
            <div className="avatar-tile avatar-tile-lg"><Avatar name={p.displayName} size={200} /></div>
            <div className="space-y-3 p-5">
              <h1 className="text-4xl">{p.displayName || 'Member name'}{p.age && <span className="font-sans text-xl font-normal text-muted-foreground">, {p.age}</span>}</h1>
              <p className="text-xs text-muted-foreground">Profile created by: {p.createdBy || '—'}</p>
              <Button className="w-full" size="lg" variant={interest ? 'outline' : 'primary'} onClick={guard(() => setInterest((v) => !v))}>{interest ? <><HeartHandshake />Interest sent (preview)</> : <><Heart />Express interest</>}</Button>
              <Button className="w-full" size="lg" variant="outline" onClick={guard(() => setShortlisted((v) => !v))}>{shortlisted ? <><BookmarkCheck />Shortlisted (preview)</> : <><Bookmark />Shortlist</>}</Button>
              {(interest || shortlisted) && <p className="text-[13px] text-muted-foreground">Temporary preview state — nothing is saved.</p>}
            </div>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-ink-muted hover:text-primary"><Flag size={13} />Report this profile</button>
        </aside>
        <div className="space-y-6">
          <section className="border border-border bg-white p-6">
            <h2 className="mb-3 text-3xl">About</h2>
            {locked ? <LoginPrompt compact title="The full introduction is visible to logged-in members." /> : <p className="text-sm text-ink-soft">{p.about || '—'}</p>}
          </section>
          {sections.map((s) => <DetailSection key={s.title} title={s.title} rows={s.rows} locked={locked && !s.open} />)}
          <DetailSection title="Contact details" rows={[['Phone', p.phone], ['Email', p.email]]} locked />
        </div>
      </div>
      <Modal open={needLogin} onClose={() => setNeedLogin(false)} title="Login required">
        <p className="mb-5 text-xs text-muted-foreground">Please log in or register to express interest or shortlist a profile.</p>
        <div className="flex gap-2"><Button to={ROUTES.login}>Log in</Button><Button to={ROUTES.register} variant="outline">Register</Button></div>
      </Modal>
    </div>
  );
}
