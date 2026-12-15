import { ArrowRight, Shield, HeartHandshake, Handshake, Users, Heart } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import AbstractPanel from '../components/ui/AbstractPanel';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/routes';

const VALUES = [
  { icon: Handshake, title: 'Trust', text: 'Clear rules, honest profiles and respectful communication from the first step.' },
  { icon: Shield, title: 'Privacy', text: 'Members decide who can see their profile and when contact details are shared.' },
  { icon: HeartHandshake, title: 'Meaningful connections', text: 'Introductions are intentional and begin with mutual interest, not pressure.' },
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="ABOUT US" title="About Elite Wedding Bells" description="A matrimonial matchmaking platform for individuals and families." />
      <section className="section page-shell planning-inner">
        <AbstractPanel icon={Heart} arch className="mx-auto aspect-[4/5] w-full max-w-sm" />
        <div className="planning-copy">
          <span className="eyebrow text-primary">OUR PURPOSE</span>
          <h2>Helping people find<br /><em>the right partner.</em></h2>
          <p>Elite Wedding Bells is a matrimonial matchmaking platform, not a wedding-planning service. It exists to help adults and their families find suitable marriage partners in a respectful, private and well-organised space.</p>
          <p className="mt-5">Our vision is a matchmaking experience that feels personal and trustworthy: one where profiles are created with care, preferences are respected and every introduction is a choice.</p>
        </div>
      </section>
      <section className="section bg-ivory">
        <div className="page-shell">
          <SectionHeading eyebrow="FOR INDIVIDUALS AND FAMILIES" title="Made for the way" italic="marriages are arranged." />
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            <div className="bg-white p-8"><Users className="text-gold" strokeWidth={1.2} size={30} /><h3 className="mt-3 text-2xl">For individuals</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Create your own profile, set your partner preferences, search at your own pace and decide when to express interest.</p></div>
            <div className="bg-white p-8"><Users className="text-gold" strokeWidth={1.2} size={30} /><h3 className="mt-3 text-2xl">For parents and family</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Create a profile on behalf of a son, daughter, brother, sister or relative. The family member’s details and your relationship to them are recorded separately.</p></div>
          </div>
        </div>
      </section>
      <section className="section page-shell">
        <SectionHeading eyebrow="OUR VALUES" title="What we" italic="stand for." />
        <div className="steps">
          {VALUES.map((v) => (
            <div key={v.title}><v.icon size={28} strokeWidth={1.3} className="mx-auto text-primary" /><h3>{v.title}</h3><p>{v.text}</p></div>
          ))}
        </div>
        <div className="mt-14 text-center"><Button to={ROUTES.register} size="lg">Create Your Profile <ArrowRight /></Button></div>
      </section>
    </>
  );
}
