import { useState } from 'react';
import DashHeader from './DashHeader';
import { Input, PasswordInput } from '../../components/ui/FormControls';
import Button from '../../components/ui/Button';
import Notice, { BACKEND_NOTICE } from '../../components/ui/Notice';
import { useForm, rules } from '../../hooks/useForm';

export default function AccountSettings() {
  const form = useForm({ email: '', phone: '', current: '', password: '', confirm: '' }, (v) => ({
    email: rules.email(v.email), phone: rules.phone(v.phone),
    ...(v.password ? { current: rules.required(v.current, 'Current password'), password: rules.minLength(v.password, 8, 'New password'), confirm: v.confirm !== v.password ? 'Passwords do not match.' : '' } : {}),
  }));
  const [ok, setOk] = useState(false);
  const { values: v, errors: e, handleChange: h } = form;
  return (
    <>
      <DashHeader title="Account settings" description="Manage your sign-in details." />
      <form noValidate onSubmit={(ev) => { ev.preventDefault(); setOk(form.check()); }} className="max-w-xl space-y-5 border border-border bg-white p-6 sm:p-8">
        <Input label="Email" name="email" type="email" value={v.email} onChange={h} error={e.email} required />
        <Input label="Mobile number" name="phone" type="tel" value={v.phone} onChange={h} error={e.phone} required />
        <h2 className="pt-2 text-2xl">Change password</h2>
        <PasswordInput label="Current password" name="current" value={v.current} onChange={h} error={e.current} />
        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordInput label="New password" name="password" value={v.password} onChange={h} error={e.password} />
          <PasswordInput label="Confirm new password" name="confirm" value={v.confirm} onChange={h} error={e.confirm} />
        </div>
        <Notice tone={ok ? 'success' : 'info'}>{BACKEND_NOTICE}</Notice>
        <Button type="submit" size="lg">Save settings</Button>
      </form>
    </>
  );
}
