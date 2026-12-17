import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Input, PasswordInput, Select, Checkbox } from '../components/ui/FormControls';
import Button from '../components/ui/Button';
import Notice, { DEMO_AUTH_NOTICE } from '../components/ui/Notice';
import { useForm, rules } from '../hooks/useForm';
import { PROFILE_FOR } from '../data/options';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';

const validate = (v) => ({
  profileFor: rules.required(v.profileFor, 'Please choose who the profile is for'),
  fullName: rules.required(v.fullName, 'Full name'),
  email: rules.email(v.email),
  phone: rules.phone(v.phone),
  password: rules.minLength(v.password, 8, 'Password'),
  confirm: v.confirm !== v.password ? 'Passwords do not match.' : rules.required(v.confirm, 'Confirm password'),
  terms: v.terms ? '' : 'You must accept the Terms & Conditions to continue.',
});

export default function Register() {
  const form = useForm({ fullName: '', email: '', phone: '', password: '', confirm: '', profileFor: '', terms: false }, validate);
  const { values: v, errors: e, handleChange: h } = form;
  const [failed, setFailed] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const STEP1 = ["profileFor", "fullName", "email", "phone"];
  const next = () => {
    const errs = validate(v);
    const bad = STEP1.filter((k) => errs[k]);
    if (bad.length) { form.setErrors(Object.fromEntries(bad.map((k) => [k, errs[k]]))); return; }
    form.setErrors({}); setStep(2);
  };
  const submit = async (ev) => {
    ev.preventDefault();
    if (step === 1) return next();
    setFailed('');
    if (!form.check()) return;
    try {
      await register(v);
      navigate(ROUTES.dashboard);
    } catch (err) {
      setFailed(err.message);
    }
  };
  return (
    <div className="auth-layout">
      <div className="auth-photo auth-bg" aria-hidden="true"></div>
      <div className="auth-form">
        <span className="eyebrow text-primary">REGISTER · STEP {step} OF 2</span>
        <h1>Your next chapter starts here.</h1>
        <div className="reg-bar"><i style={{ width: step === 1 ? "50%" : "100%" }} /></div>
        <form noValidate onSubmit={submit} className="form-stack">
          {step === 1 ? (
            <>
              <Select label="Profile being created for" name="profileFor" options={PROFILE_FOR} value={v.profileFor} onChange={h} error={e.profileFor} required />
              <Input label="Full name" name="fullName" value={v.fullName} onChange={h} error={e.fullName} autoComplete="name" required />
              <Input label="Email" name="email" type="email" value={v.email} onChange={h} error={e.email} autoComplete="email" required />
              <Input label="Mobile number" name="phone" type="tel" value={v.phone} onChange={h} error={e.phone} autoComplete="tel" required />
              <Button type="submit" size="lg" className="w-full">Save &amp; next</Button>
            </>
          ) : (
            <>
              <PasswordInput label="Password" name="password" value={v.password} onChange={h} error={e.password} hint="At least 8 characters." autoComplete="new-password" required />
              <PasswordInput label="Confirm password" name="confirm" value={v.confirm} onChange={h} error={e.confirm} autoComplete="new-password" required />
              <Checkbox name="terms" checked={v.terms} onChange={h} error={e.terms} label={<>I agree to the <Link to={ROUTES.terms} className="text-primary underline">Terms &amp; Conditions</Link> and <Link to={ROUTES.privacy} className="text-primary underline">Privacy Policy</Link>.</>} />
              <Notice tone={failed ? "error" : "info"}>{failed || DEMO_AUTH_NOTICE}</Notice>
              <div className="reg-actions">
                <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)}>Back</Button>
                <Button type="submit" size="lg" className="flex-1">Create account</Button>
              </div>
            </>
          )}
          <p className="text-center text-xs text-muted-foreground">Already registered? <Link to={ROUTES.login} className="text-primary">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}
