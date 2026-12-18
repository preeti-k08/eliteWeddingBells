import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Input, PasswordInput, Checkbox } from '../components/ui/FormControls';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Notice from '../components/ui/Notice';
import { useForm, rules } from '../hooks/useForm';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const form = useForm({ identifier: '', password: '', remember: false }, (v) => ({ identifier: rules.emailOrPhone(v.identifier), password: rules.required(v.password, 'Password') }));
  const [failed, setFailed] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [forgot, setForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetErr, setResetErr] = useState('');
  const [resetDone, setResetDone] = useState(false);
  const { values: v, errors: e, handleChange: h } = form;

  const submit = async (ev) => {
    ev.preventDefault();
    setFailed('');
    if (!form.check()) return;
    try {
      const u = await login({ ...v, identifier: v.identifier.trim() });
      if (u.emailVerified) navigate(ROUTES.dashboard);
      else navigate(ROUTES.verifyEmail, { state: { send: true } });
    } catch (err) {
      setFailed(err.message);
    }
  };

  const reset = (ev) => {
    ev.preventDefault();
    const m = rules.emailOrPhone(resetEmail);
    setResetErr(m); setResetDone(!m);
  };

  return (
    <div className="auth-layout">
      <div className="auth-photo auth-bg" aria-hidden="true"></div>
      <div className="auth-form">
        <span className="eyebrow text-primary">WELCOME BACK</span>
        <h1>Log in to continue.</h1>
        <p>View full profiles and manage your matches.</p>
        <form noValidate onSubmit={submit} className="form-stack">
          <Input label="Email or mobile number" name="identifier" value={v.identifier} onChange={h} error={e.identifier} autoComplete="username" required />
          <PasswordInput label="Password" name="password" value={v.password} onChange={h} error={e.password} autoComplete="current-password" required />
          <div className="flex items-center justify-between">
            <Checkbox name="remember" checked={v.remember} onChange={h} label="Remember me" />
            <button type="button" onClick={() => { setForgot(true); setResetDone(false); }} className="text-xs text-primary">Forgot password?</button>
          </div>
          {failed && <Notice tone="error">{failed}</Notice>}
          <Button type="submit" size="lg" className="w-full">Log in</Button>
          <p className="text-center text-xs text-muted-foreground">New here? <Link to={ROUTES.register} className="text-primary">Create an account</Link></p>
        </form>
      </div>
      <Modal open={forgot} onClose={() => setForgot(false)} title="Reset your password">
        <form noValidate onSubmit={reset} className="space-y-4">
          <p className="text-xs text-muted-foreground">Enter your email or mobile number and we will send reset instructions.</p>
          <Input label="Email or mobile number" value={resetEmail} onChange={(ev) => setResetEmail(ev.target.value)} error={resetErr} />
          {resetDone && <Notice tone="success">Looks valid. Password reset by email is coming soon.</Notice>}
          <Button type="submit" className="w-full">Send reset link</Button>
        </form>
      </Modal>
    </div>
  );
}
