import { useEffect, useState } from 'react';
import { UserRound, PenLine, MapPin, Briefcase } from 'lucide-react';
import DashHeader from './DashHeader';
import EmptyState from '../../components/ui/EmptyState';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import { SECTIONS, INITIAL_CREATOR, INITIAL_PROFILE, REVIEW_ROWS } from '../../components/profile/profileSections';
import { profileService } from '../../services/profileService';
import { ROUTES } from '../../constants/routes';

/** Compact profile view: sections flow in columns so it fits one screen. */
export default function MyProfile() {
  const [mine, setMine] = useState(null);
  useEffect(() => { profileService.getMine().then(setMine).catch(() => {}); }, []);
  const p = mine?.profile || INITIAL_PROFILE;
  const c = mine?.creator || INITIAL_CREATOR;
  return (
    <div className="mp">
      <DashHeader title="My profile" description="This is how your profile information is organised.">
        <Button to={ROUTES.editProfile} variant="outline"><PenLine />Edit profile</Button>
      </DashHeader>
      {!mine && <EmptyState icon={UserRound} title="You haven't created a profile yet" description="Create your profile to start receiving matches and interests." action={{ label: 'Create profile', to: ROUTES.createProfile }} />}
      {mine && (
        <>
          <div className="mp-hero">
            <Avatar name={p.fullName} src={p.photo} size={72} />
            <div>
              <h2>{p.fullName}</h2>
              <p><span><Briefcase size={15} />{p.profession}</span><span><MapPin size={15} />{[p.city, p.country].filter(Boolean).join(', ')}</span></p>
            </div>
          </div>
          <div className="mp-cols">
            {SECTIONS.map((s) => {
              const rows = REVIEW_ROWS[s.id](p, c).filter(([, v]) => v);
              if (!rows.length) return null;
              return (
                <section key={s.id} className="mp-card">
                  <h3>{s.title}</h3>
                  <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
