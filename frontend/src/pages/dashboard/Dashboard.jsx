import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, HeartHandshake, Bookmark, Send, Inbox, MapPin, Briefcase } from 'lucide-react';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import { SECTIONS, validateSection } from '../../components/profile/profileSections';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import { matchService } from '../../services/matchService';
import { interestService } from '../../services/interestService';
import { ROUTES } from '../../constants/routes';

const CHECKLIST = [
  ['basic', 'Basic info'], ['personal', 'Personal'], ['career', 'Education & career'], ['family', 'Family'],
  ['location', 'Location'], ['preferences', 'Partner preferences'], ['privacy', 'Privacy'],
];

/** Compact overview: everything fits on one screen. */
export default function Dashboard() {
  const { user } = useAuth();
  const [mine, setMine] = useState(null);
  const [data, setData] = useState({ matches: [], shortlisted: 0, sent: [], received: [] });
  useEffect(() => {
    profileService.getMine().then(setMine).catch(() => {});
    Promise.all([matchService.recommended(), matchService.shortlisted(), interestService.sent(), interestService.received()])
      .then(([m, s, se, re]) => setData({ matches: m.items, shortlisted: s.items.length, sent: se.items, received: re.items }))
      .catch(() => {});
  }, []);

  const done = (id) => {
    if (!mine) return false;
    const sec = SECTIONS.find((s) => s.id === id);
    return sec ? Object.values(validateSection(sec, mine.profile, mine.creator)).filter(Boolean).length === 0 : false;
  };
  const complete = CHECKLIST.filter(([id]) => done(id)).length;
  const pct = Math.round((complete / CHECKLIST.length) * 100);
  const pending = data.received.filter((i) => i.status === 'pending').length;
  const hasData = Boolean(mine);
  const stats = [['Matches', data.matches.length, ROUTES.myMatches, HeartHandshake], ['Shortlisted', data.shortlisted, ROUTES.shortlisted, Bookmark], ['Sent', data.sent.length, ROUTES.interests, Send], ['Received', data.received.length, ROUTES.interests, Inbox]];

  const R = 42, C = 2 * Math.PI * R;
  return (
    <div className="ovx">
      <div className="ovx-top">
        <section className="ovx-hero">
          <div className="ovx-hero-id">
            <Avatar name={user?.displayName || "Member"} src={mine?.profile.photo} size={68} />
            <div>
              <span>Member dashboard</span>
              <h1>{user?.firstName ? `Welcome, ${user.firstName}` : "Welcome"}</h1>
              <p>{hasData ? `You have ${pending} new interest${pending === 1 ? "" : "s"} waiting for a reply.` : "Your matrimonial dashboard."}</p>
            </div>
          </div>
          <div className="ovx-hero-actions">
            <Button to={ROUTES.browse}>Find matches <ArrowRight /></Button>
            <Link to={ROUTES.interests} className="ovx-ghost">View interests</Link>
          </div>
        </section>

        <section className="ovx-complete">
          <div className="ovx-ring" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <svg viewBox="0 0 100 100" width="104" height="104">
              <defs><linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3DC93" /><stop offset="1" stopColor="#9C7425" /></linearGradient></defs>
              <circle cx="50" cy="50" r={R} fill="none" stroke="#EBD9F6" strokeWidth="9" />
              <circle cx="50" cy="50" r={R} fill="none" stroke="url(#ringG)" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} transform="rotate(-90 50 50)" />
            </svg>
            <strong>{pct}%</strong>
          </div>
          <div className="ovx-complete-body">
            <h2>Profile completion</h2>
            <p>{pct === 100 ? "Your profile is complete." : "Finish the remaining sections to appear in searches."}</p>
            <Button to={hasData ? ROUTES.editProfile : ROUTES.createProfile} size="sm">{hasData ? "Complete profile" : "Create profile"} <ArrowRight /></Button>
          </div>
          <ul className="ovx-steps">
            {CHECKLIST.map(([id, label]) => <li key={id} className={done(id) ? "is-done" : ""}>{done(id) ? <Check size={13} strokeWidth={3} /> : <i />}{label}</li>)}
          </ul>
        </section>
      </div>

      {hasData && (
        <div className="ovx-stats">
          {stats.map(([label, n, to, Icon]) => (
            <Link key={label} to={to} className="ovx-stat"><span className="ovx-stat-ic"><Icon size={22} strokeWidth={1.8} /></span><div><strong>{n}</strong><em>{label}</em></div></Link>
          ))}
        </div>
      )}

      {hasData && data.matches.length > 0 && (
        <section className="ovx-recs">
          <div className="ovx-recs-head"><h2>Recommended for you</h2><Link to={ROUTES.myMatches}>View all <ArrowRight size={14} /></Link></div>
          <div className="ovx-rec-grid">
            {data.matches.slice(0, 5).map((p) => (
              <Link key={p.id} to={ROUTES.profile(p.id)} className="ovx-rec">
                <Avatar name={p.displayName} size={64} />
                <strong>{p.displayName}</strong>
                <b>{p.age} yrs</b>
                <span><MapPin size={13} />{p.city}</span>
                <span><Briefcase size={13} />{p.profession}</span>
                <i>View profile <ArrowRight size={13} /></i>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
