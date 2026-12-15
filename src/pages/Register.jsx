import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Input, PasswordInput, ChoiceCards, Checkbox } from '../components/ui/FormControls';
import Button from '../components/ui/Button';
import AbstractPanel from '../components/ui/AbstractPanel';
import Notice, { BACKEND_NOTICE } from '../components/ui/Notice';
import { useForm, rules } from '../hooks/useForm';
import { PROFILE_FOR } from '../data/options';
import { ROUTES } from '../constants/routes';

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
  const [done, setDone] = useState(false);
  return (
    <div className="auth-layout">
      <AbstractPanel icon={Heart} className="auth-photo" />
      <div className="auth-form !max-w-xl">
        <span className="eyebrow text-primary">REGISTER</span>
        <h1>Your next chapter starts here.</h1>
        <p>Create an account for yourself or on behalf of a family member.</p>
        <form noValidate onSubmit={(ev) => { ev.preventDefault(); setDone(form.check()); }} className="form-stack">
          <Input label="Full name" name="fullName" value={v.fullName} onChange={h} error={e.fullName} autoComplete="name" required />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Email" name="email" type="email" value={v.email} onChange={h} error={e.email} autoComplete="email" required />
            <Input label="Mobile number" name="phone" type="tel" value={v.phone} onChange={h} error={e.phone} autoComplete="tel" required />
            <PasswordInput label="Password" name="password" value={v.password} onChange={h} error={e.password} hint="At least 8 characters." autoComplete="new-password" required />
            <PasswordInput label="Confirm password" name="confirm" value={v.confirm} onChange={h} error={e.confirm} autoComplete="new-password" required />
          </div>
          <ChoiceCards label="Profile being created for" name="profileFor" options={PROFILE_FOR} value={v.profileFor} onChange={form.setValue} error={e.profileFor} columns="grid-cols-2 sm:grid-cols-3" required />
          <Checkbox name="terms" checked={v.terms} onChange={h} error={e.terms} label={<>I agree to the <Link to={ROUTES.terms} className="text-primary underline">Terms &amp; Conditions</Link> and <Link to={ROUTES.privacy} className="text-primary underline">Privacy Policy</Link>.</>} />
          <Notice tone={done ? 'success' : 'info'}>{done ? 'Details look valid. ' : ''}{BACKEND_NOTICE}</Notice>
          <Button type="submit" size="lg" className="w-full">Create account</Button>
          <p className="text-center text-xs text-muted-foreground">Already registered? <Link to={ROUTES.login} className="text-primary">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}
