import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { profileService } from '../../services/profileService';
import { ROUTES } from '../../constants/routes';
import { ArrowLeft, ArrowRight, Check, Pencil, Save } from 'lucide-react';
import Button from '../ui/Button';
import Notice, { BACKEND_NOTICE, DEMO_PROFILE_NOTICE } from '../ui/Notice';
import { SECTIONS, INITIAL_CREATOR, INITIAL_PROFILE, validateSection, REVIEW_ROWS } from './profileSections';

/** Multi-step create-profile flow: 8 sections + review. Frontend only. */
export default function ProfileWizard() {
  const [creator, setCreator] = useState(INITIAL_CREATOR);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [draftNote, setDraftNote] = useState(false);

  const { account } = useAuth();
  const navigate = useNavigate();
  const note = account ? DEMO_PROFILE_NOTICE : BACKEND_NOTICE;
  // Resume what this account saved earlier.
  useEffect(() => {
    if (!account) return;
    profileService.getMine().then((m) => {
      if (m) { setCreator(m.creator); setProfile(m.profile); } else setProfile((p) => ({ ...p, fullName: account.displayName }));
    });
  }, []);
  const keep = () => (account ? profileService.update({ creator, profile }).catch(() => setErrors({ save: 'Could not save.' })) : Promise.resolve());

  const total = SECTIONS.length;
  const review = step === total;
  const section = SECTIONS[step];

  const h = (e) => {
    const { name, type, checked, value } = e.target;
    setProfile((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
  };
  const setCreatorField = (k, v) => { setCreator((c) => ({ ...c, [k]: v })); setErrors((er) => ({ ...er, [k]: undefined })); };

  const next = () => {
    const found = validateSection(section, profile, creator);
    setErrors(found);
    if (Object.keys(found).length === 0) { keep(); setStep((s) => s + 1); setDraftNote(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };
  const back = () => { setErrors({}); setStep((s) => Math.max(0, s - 1)); };
  const submit = async () => {
    const firstBad = SECTIONS.findIndex((s) => Object.keys(validateSection(s, profile, creator)).length);
    if (firstBad >= 0) { setStep(firstBad); setErrors(validateSection(SECTIONS[firstBad], profile, creator)); return; }
    if (account) { await keep(); navigate(ROUTES.myProfile); return; }
    setSubmitted(true);
  };

  if (submitted) return <Notice tone="success">Your profile details passed validation. Register or log in to save a profile.</Notice>;

  const pct = Math.round((step / total) * 100);
  return (
    <div className="wiz-layout">
      <aside className="wiz-aside" aria-label="Profile steps">
        <div className="wiz-progress">
          <div className="mb-2 flex items-center justify-between"><span>{review ? 'Review' : `Step ${step + 1} of ${total}`}</span><span>{pct}%</span></div>
          <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
        </div>
        <ol className="wiz-steps">
          {[...SECTIONS.map((s) => s.title), 'Review'].map((t, i) => (
            <li key={t}>
              <button type="button" disabled={i > step} onClick={() => { setErrors({}); setStep(i); }} className={`wiz-step ${i === step ? 'is-current' : i < step ? 'is-done' : ''}`} aria-current={i === step ? 'step' : undefined}>
                <span className="wiz-num">{i < step ? <Check size={15} /> : i + 1}</span>{t}
              </button>
            </li>
          ))}
        </ol>
      </aside>
      <div className="wiz-main space-y-8">
      {!review ? (
        <section className="border border-border bg-white p-6 sm:p-8">
          <h2 className="text-3xl">{section.title}{section.optional && <span className="ml-3 align-middle font-sans text-xs text-ink-muted">Optional</span>}</h2>
          <p className="mb-6 mt-1 text-xs text-muted-foreground">{section.blurb}</p>
          <section.Fields p={profile} c={creator} e={errors} h={h} setCreator={setCreatorField} />
        </section>
      ) : (
        <div className="space-y-5">
          {SECTIONS.map((s, i) => (
            <section key={s.id} className="border border-border bg-white p-6">
              <div className="mb-4 flex items-center justify-between"><h3 className="text-2xl">{s.title}</h3><button onClick={() => { setErrors({}); setStep(i); }} className="flex items-center gap-1.5 text-xs text-primary"><Pencil size={13} />Edit</button></div>
              <dl className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {REVIEW_ROWS[s.id](profile, creator).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-border pb-2 text-xs"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v || '—'}</dd></div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}

      {draftNote && <Notice tone="success">{account ? 'Draft saved. ' : 'Draft kept in this browser tab only. '}{note}</Notice>}
      {!draftNote && <Notice>{note}</Notice>}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" size="lg" disabled={step === 0} onClick={back}><ArrowLeft />Previous</Button>
        <div className="flex flex-wrap gap-3">
          {!review && <Button variant="ghost" size="lg" onClick={() => { keep(); setDraftNote(true); }}><Save />Save draft</Button>}
          {review ? <Button size="lg" onClick={submit}>Submit profile <ArrowRight /></Button> : <Button size="lg" onClick={next}>{step === total - 1 ? 'Review profile' : 'Save & continue'}<ArrowRight /></Button>}
        </div>
      </div>
      </div>
    </div>
  );
}
