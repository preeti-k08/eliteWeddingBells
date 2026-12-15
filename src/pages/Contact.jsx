import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, AlertTriangle } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { Input, Textarea } from '../components/ui/FormControls';
import Button from '../components/ui/Button';
import Notice, { BACKEND_NOTICE } from '../components/ui/Notice';
import { useForm, rules } from '../hooks/useForm';

const INFO = [{ icon: Mail, label: 'Email', value: 'Email address to be added' }, { icon: Phone, label: 'Phone', value: 'Phone number to be added' }, { icon: MapPin, label: 'Address', value: 'Office address to be added' }];
const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const form = useForm(EMPTY, (v) => ({ name: rules.required(v.name, 'Name'), email: rules.email(v.email), subject: rules.required(v.subject, 'Subject'), message: rules.minLength(v.message, 10, 'Message') }));
  const [status, setStatus] = useState('idle'); // idle | error | success
  const { values: v, errors: e, handleChange: h } = form;
  const submit = (ev) => { ev.preventDefault(); const ok = form.check(); setStatus(ok ? 'success' : 'error'); if (ok) { form.setValues(EMPTY); } };
  return (
    <>
      <PageHeader eyebrow="CONTACT" title="Contact us" description="Questions about the platform? Send us a message." />
      <div className="section page-shell grid gap-10 md:grid-cols-[1fr_340px]">
        <form noValidate onSubmit={submit} className="space-y-4 border border-border p-6 sm:p-8">
          {status === 'success' && <div role="status" className="flex gap-3 border border-green-300 bg-green-50 p-4 text-xs text-green-900"><CheckCircle2 size={18} className="shrink-0" /><div><p className="font-medium">Message validated.</p><p className="mt-0.5">{BACKEND_NOTICE}</p></div></div>}
          {status === 'error' && <div role="alert" className="flex gap-3 border border-red-300 bg-red-50 p-4 text-xs text-red-900"><AlertTriangle size={18} className="shrink-0" />Please correct the highlighted fields and try again.</div>}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Your name" name="name" value={v.name} onChange={h} error={e.name} required />
            <Input label="Email" name="email" type="email" value={v.email} onChange={h} error={e.email} required />
          </div>
          <Input label="Subject" name="subject" value={v.subject} onChange={h} error={e.subject} required />
          <Textarea label="Message" name="message" rows={6} value={v.message} onChange={h} error={e.message} required />
          <Button type="submit" size="lg">Send message</Button>
        </form>
        <aside className="h-fit space-y-5 bg-secondary/60 p-6">
          <h2 className="text-3xl">Contact details</h2>
          <Notice>These details are placeholders and will be updated once confirmed.</Notice>
          {INFO.map((i) => <div key={i.label} className="flex gap-3"><i.icon size={17} className="mt-0.5 text-primary" /><div><p className="text-xs font-medium">{i.label}</p><p className="text-xs text-muted-foreground">{i.value}</p></div></div>)}
        </aside>
      </div>
    </>
  );
}
