import { Link } from 'react-router-dom';
import { UserRound, Search, Bookmark, Send, Inbox, Settings, ArrowRight } from 'lucide-react';
import DashHeader from './DashHeader';
import Button from '../../components/ui/Button';
import { ROUTES } from '../../constants/routes';

const SHORTCUTS = [
  { label: 'My Profile', text: 'View and edit your profile', icon: UserRound, to: ROUTES.myProfile },
  { label: 'Browse Matches', text: 'Search and filter profiles', icon: Search, to: ROUTES.browse },
  { label: 'Shortlisted Profiles', text: 'Profiles you saved', icon: Bookmark, to: ROUTES.shortlisted },
  { label: 'Interests Sent', text: 'Track your requests', icon: Send, to: ROUTES.interests },
  { label: 'Interests Received', text: 'Accept or decline', icon: Inbox, to: ROUTES.interests },
  { label: 'Account Settings', text: 'Email, mobile and password', icon: Settings, to: ROUTES.settings },
];
const CHECKLIST = ['Basic information', 'Personal details', 'Education & career', 'Family details', 'Location', 'Partner preferences', 'Privacy preferences'];

export default function Dashboard() {
  const pct = 0; // Phase 2: derive from the saved profile
  return (
    <>
      <section className="mb-8 border border-border bg-secondary/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="!mb-1 text-3xl">Profile completion</h2><p className="text-xs text-muted-foreground">Complete your profile to appear in searches and receive interests.</p></div>
          <Button to={ROUTES.createProfile} size="lg">Create profile <ArrowRight /></Button>
        </div>
        <div className="mt-5 flex items-center gap-4"><div className="progress-track flex-1 !bg-white" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="progress-fill" style={{ width: `${pct}%` }} /></div><span className="text-xs font-medium">{pct}%</span></div>
        <ul className="mt-5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">{CHECKLIST.map((c) => <li key={c} className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full border border-lavender bg-white" />{c}</li>)}</ul>
      </section>
      <DashHeader title="Welcome" description="Your matrimonial dashboard." />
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
