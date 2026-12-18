import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/FormControls';
import Button from '../components/ui/Button';
import Notice from '../components/ui/Notice';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';

const COOLDOWN = 60;

/** Step after register / login: the member types the 6 digit code emailed to them. */
export default function VerifyEmail() {
  const { user, loading, verifyEmail, resendCode, logout } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(state?.fromRegister ? COOLDOWN : 0);

  useEffect(() => {
    if (wait <= 0) return undefined;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const resend = async () => {
    setError('');
    setInfo('');
    try {
      await resendCode();
      setInfo('A new code has been sent.');
      setWait(COOLDOWN);
    } catch (err) {
      const seconds = Number(/(\d+) seconds/.exec(err.message)?.[1]);
      if (seconds) setWait(seconds); else setError(err.message);
    }
  };

  // Coming from the login page with an unverified email: send a fresh code once.
  useEffect(() => { if (state?.send) resend(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async (ev) => {
    ev.preventDefault();
    setError('');
    if (!/^\d{6}$/.test(code)) return setError('Enter the 6 digit code from the email.');
    setBusy(true);
    try {
      await verifyEmail(code); // on success the member is verified and this page redirects below
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return null;
  if (!user) return <Navigate to={ROUTES.login} replace />;
  if (user.emailVerified) return <Navigate to={ROUTES.createProfile} replace />;

  return (
    <div className="auth-layout">
      <div className="auth-photo auth-bg" aria-hidden="true"></div>
      <div className="auth-form">
        <span className="eyebrow text-primary">ONE LAST STEP</span>
        <h1>Verify your email.</h1>
        <p>We sent a 6 digit code to <strong>{user.email}</strong>. It is valid for 10 minutes. Please also check your spam folder.</p>
        <form noValidate onSubmit={submit} className="form-stack">
          <Input label="Verification code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} required />
          {error && <Notice tone="error">{error}</Notice>}
          {info && !error && <Notice tone="success">{info}</Notice>}
          <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? 'Verifying…' : 'Verify email'}</Button>
          <div className="flex items-center justify-between text-xs">
            <button type="button" className="text-primary" onClick={resend} disabled={wait > 0}>{wait > 0 ? `Resend code in ${wait}s` : 'Resend code'}</button>
            <button type="button" className="text-primary" onClick={async () => { await logout(); navigate(ROUTES.register); }}>Use a different email</button>
          </div>
        </form>
      </div>
    </div>
  );
}
