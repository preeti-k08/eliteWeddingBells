import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserRound, Search, Bookmark, Send, Inbox, Settings, ArrowRight, Check, HeartHandshake } from 'lucide-react';
import DashHeader from './DashHeader';
import Button from '../../components/ui/Button';
import ProfileGrid from '../../components/profile/ProfileGrid';
import { SECTIONS, validateSection } from '../../components/profile/profileSections';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import { matchService } from '../../services/matchService';
import { interestService } from '../../services/interestService';
import { ROUTES } from '../../constants/routes';

const SHORTCUTS = [
  { label: 'My Profile', text: 'View and edit your profile', icon: UserRound, to: ROUTES.myProfile },
  { label: 'Browse Matches', text: 'Search and filter profiles', icon: Search, to: ROUTES.browse },
  { label: 'Shortlisted Profiles', text: 'Profiles you saved', icon: Bookmark, to: ROUTES.shortlisted },
  { label: 'Interests Sent', text: 'Track your requests', icon: Send, to: ROUTES.interests },
  { label: 'Interests Received', text: 'Accept or decline', icon: Inbox, to: ROUTES.interests },
  { label: 'Account Settings', text: 'Email, mobile and password', icon: Settings, to: ROUTES.settings },
];
const CHECKLIST = [
  ['basic', 'Basic information'], ['personal', 'Personal details'], ['career', 'Education & career'], ['family', 'Family details'],
  ['location', 'Location'], ['preferences', 'Partner preferences'], ['privacy', 'Privacy preferences'],
];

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

  return (
    <>
      <section className="mb-8 border border-border bg-secondary/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="!mb-1 text-3xl">Profile completion</h2><p className="text-xs text-muted-foreground">{pct === 100 ? 'Your profile is complete.' : 'Complete your profile to appear in searches and receive interests.'}</p></div>
          <Button to={hasData ? ROUTES.editProfile : ROUTES.createProfile} size="lg">{hasData ? 'Complete profile' : 'Create profile'} <ArrowRight /></Button>
        </div>
        <div className="mt-5 flex items-center gap-4"><div className="progress-track flex-1 !bg-white" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="progress-fill" style={{ width: `${pct}%` }} /></div><span className="text-xs font-medium">{pct}%</span></div>
        <ul className="mt-5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
          {CHECKLIST.map(([id, label]) => (
            <li key={id} className={`flex items-center gap-2 ${done(id) ? '!text-ink' : ''}`}>
              {done(id) ? <span className="chk-done"><Check size={11} strokeWidth={3} /></span> : <span className="h-3.5 w-3.5 rounded-full border border-lavender bg-white" />}{label}
            </li>
          ))}
        </ul>
      </section>

      <DashHeader title={user?.firstName ? `Welcome, ${user.firstName}` : 'Welcome'} description={hasData ? `You have ${pending} new interest${pending === 1 ? '' : 's'} waiting for a reply.` : 'Your matrimonial dashboard.'} />

      {hasData && (
        <div className="stat-tiles">
          {[['Recommended matches', data.matches.length, ROUTES.myMatches, HeartHandshake], ['Shortlisted', data.shortlisted, ROUTES.shortlisted, Bookmark], ['Interests sent', data.sent.length, ROUTES.interests, Send], ['Interests received', data.received.length, ROUTES.interests, Inbox]].map(([label, n, to, Icon]) => (
            <Link key={label} to={to} className="stat-tile"><Icon size={22} strokeWidth={1.5} /><strong>{n}</strong><span>{label}</span></Link>
          ))}
        </div>
      )}

      {hasData && data.matches.length > 0 && (
        <section className="mb-10">
          <div className="mb-4 flex items-end justify-between gap-4"><h2 className="!mb-0 text-3xl">Recommended for you</h2><Link to={ROUTES.myMatches} className="flex items-center gap-1 text-xs text-primary">View all <ArrowRight size={14} /></Link></div>
          <ProfileGrid profiles={data.matches.slice(0, 3)} />
        </section>
      )}

      <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {SHORTCUTS.map(({ label, text, icon: Icon, to }) => (
          <Link key={label} to={to} className="group bg-white p-6 transition-colors hover:bg-secondary/60">
            <Icon size={22} strokeWidth={1.4} className="text-gold" />
            <h3 className="mt-4 text-2xl">{label}</h3><p className="mt-1 text-xs text-muted-foreground">{text}</p>
            <ArrowRight size={15} className="mt-4 text-primary transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </>
  );
}
