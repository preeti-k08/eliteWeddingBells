import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Heart, HeartHandshake, Flag, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import BackButton from '../components/ui/BackButton';
import Avatar from '../components/ui/Avatar';
import { profileService } from '../services/profileService';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Notice from '../components/ui/Notice';
import LoginPrompt from '../components/ui/LoginPrompt';
import DetailSection from '../components/profile/DetailSection';
import { useAuth } from '../context/AuthContext';
import { matchService } from '../services/matchService';
import { interestService } from '../services/interestService';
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

  const [msg, setMsg] = useState('');
  const guard = (fn) => async () => {
    if (locked) return setNeedLogin(true);
    try { setMsg(''); await fn(); } catch (err) { setMsg(err.message); }
  };

  const sections = [
    { title: 'Basic information', open: true, rows: [['Age', p.age], ['Height', p.height], ['Marital status', p.maritalStatus], ['Mother tongue', p.motherTongue], ['Religion', p.religion], ['Community', p.community], ['Diet', p.diet]] },
    { title: 'Location', open: true, rows: [['Country', p.country], ['State / region', p.state], ['City', p.city]] },
    { title: 'Education & career', rows: [['Education', p.education], ['Institution', p.institution], ['Profession', p.profession], ['Employer', p.employer], ['Annual income', p.income]] },
    { title: 'Family details', rows: [['Family type', p.familyType], ['Father', p.father], ['Mother', p.mother], ['Siblings', p.siblings]] },
    { title: 'Partner preferences', rows: [['Age range', p.prefAge], ['Religion', p.prefReligion], ['Community', p.prefCommunity], ['Education', p.prefEducation], ['Location', p.prefLocation]] },
  ];

  const place = [p.city, p.state].filter(Boolean).join(", ");
  return (
    <div className="pd page-shell">
      <BackButton className="back-in-page" />
      {!p.displayName && <Notice className="mb-6">This profile is not available. It may be hidden or no longer exist.</Notice>}

      <div className="pd-layout">
        <aside className="pd-side">
          <div className="pd-photo"><Avatar name={p.displayName} src={p.photoUrl} size={150} /></div>
          <div className="pd-side-body">
            <h1>{p.displayName || "Member name"}</h1>
            <p className="pd-sub">{p.age ? `${p.age} yrs` : ""}{p.age && p.height ? " · " : ""}{p.height || ""}</p>
            <p className="pd-by">Profile created by: {p.createdBy || "—"}</p>
            <ul className="pd-facts">
              {place && <li><MapPin size={16} />{place}</li>}
              {p.profession && <li><Briefcase size={16} />{p.profession}</li>}
              {p.education && <li><GraduationCap size={16} />{p.education}</li>}
              {p.religion && <li><Heart size={16} />{p.religion}{p.community ? ` · ${p.community}` : ""}</li>}
            </ul>
            <div className="pd-actions">
              <Button size="lg" variant={interest ? "outline" : "primary"} onClick={guard(async () => { if (!interest) await interestService.send(id); setInterest(true); })}>{interest ? <><HeartHandshake />Interest sent</> : <><Heart />Express interest</>}</Button>
              <Button size="lg" variant="outline" onClick={guard(async () => { await (shortlisted ? matchService.unshortlist(id) : matchService.shortlist(id)); setShortlisted((v) => !v); })}>{shortlisted ? <><BookmarkCheck />Shortlisted</> : <><Bookmark />Shortlist</>}</Button>
              {msg ? <span className="pd-note" role="alert">{msg}</span> : $1}
            </div>
          </div>
        </aside>

        <div className="pd-sheet">
          <section className="pd-sec pd-about">
            <h2>About</h2>
            {locked ? <LoginPrompt compact title="The full introduction is visible to logged-in members." /> : <p>{p.about || "—"}</p>}
          </section>
          {sections.map((s) => <DetailSection key={s.title} title={s.title} rows={s.rows} locked={locked && !s.open} />)}
          <DetailSection title="Contact details" rows={[["Phone", p.phone], ["Email", p.email]]} locked={!p.phone && !p.email} />
        </div>
      </div>
      <Modal open={needLogin} onClose={() => setNeedLogin(false)} title="Login required">
        <p className="mb-5 text-xs text-muted-foreground">Please log in or register to express interest or shortlist a profile.</p>
        <div className="flex gap-2"><Button to={ROUTES.login}>Log in</Button><Button to={ROUTES.register} variant="outline">Register</Button></div>
      </Modal>
    </div>
  );
}
