import { useEffect, useState } from 'react';
import { profileService } from '../../services/profileService';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import Notice, { BACKEND_NOTICE } from '../ui/Notice';
import { SECTIONS, INITIAL_CREATOR, INITIAL_PROFILE, validateSection } from './profileSections';
import { ROUTES } from '../../constants/routes';

/** Edit all sections on one page (accordion). Includes Partner Preferences and Privacy. */
export default function ProfileEditForm() {
  const navigate = useNavigate();
  const [creator, setCreator] = useState(INITIAL_CREATOR);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState('basic');
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    profileService.getMine().then((m) => { if (m) { setCreator(m.creator); setProfile(m.profile); } }).catch(() => {});
  }, []);

  const h = (e) => {
    const { name, type, checked, value } = e.target;
    setProfile((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
  };
  const setCreatorField = (k, v) => setCreator((c) => ({ ...c, [k]: v }));

  const save = (ev) => {
    ev.preventDefault();
    const all = {};
    let firstBad = null;
    SECTIONS.forEach((s) => { const f = validateSection(s, profile, creator); if (Object.keys(f).length) { Object.assign(all, f); firstBad ||= s.id; } });
    setErrors(all);
    setSaved(!firstBad);
    if (firstBad) setOpen(firstBad);
  };

  return (
    <form onSubmit={save} noValidate className="space-y-3">
      {SECTIONS.map((s) => (
        <section key={s.id} className="border border-border bg-white">
          <button type="button" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? '' : s.id)} className="flex w-full items-center justify-between px-5 py-4 text-left">
            <span className="font-serif text-2xl">{s.title}</span><ChevronDown size={18} className={`text-primary transition-transform ${open === s.id ? 'rotate-180' : ''}`} />
          </button>
          {open === s.id && <div className="border-t border-border p-5"><s.Fields p={profile} c={creator} e={errors} h={h} setCreator={setCreatorField} /></div>}
        </section>
      ))}
      <Notice tone={saved ? 'success' : 'info'}>{saved ? 'Looks good. ' : ''}{BACKEND_NOTICE}</Notice>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline" size="lg" onClick={() => navigate(ROUTES.myProfile)}>Cancel</Button>
        <Button type="submit" size="lg">Save changes</Button>
      </div>
    </form>
  );
}
