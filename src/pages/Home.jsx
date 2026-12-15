import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, UserPlus, SlidersHorizontal, Bookmark, MessagesSquare, Users, Lock, HeartHandshake, Search, ShieldCheck, Heart, Mail } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import Accordion from '../components/ui/Accordion';
import { FAQS } from '../data/faqs';
import { ROUTES } from '../constants/routes';
import BizCard from '../components/ui/BizCard';
import BrandMark from '../components/ui/BrandMark';
import ContactLines from '../components/ui/ContactLines';
import { BRAND } from '../constants/brand';

const HOW = [
  { icon: UserPlus, title: 'Create a profile', text: 'Register for yourself or on behalf of a family member and describe the person getting married.' },
  { icon: Search, title: 'Discover matches', text: 'Search and filter by age, location, education, occupation and partner preferences.' },
  { icon: Bookmark, title: 'Shortlist', text: 'Save the profiles you like and come back to them whenever you are ready.' },
  { icon: HeartHandshake, title: 'Express interest', text: 'Let someone know you are interested and wait for a considered reply.' },
];
const WHY = [
  { icon: Users, title: 'Built for families', text: 'Individuals, parents and siblings can all create profiles, with the creator’s relationship recorded separately.' },
  { icon: Lock, title: 'Privacy first', text: 'Visitors see only a limited preview. Detailed profiles and contact details need a login.' },
  { icon: SlidersHorizontal, title: 'Search that fits', text: 'Filter by the criteria that matter, from age and location to education and profession.' },
  { icon: ShieldCheck, title: 'You stay in control', text: 'Choose who sees your profile and when your contact details are shared.' },
];
const PROCESS = ['Register your account', 'Create the matrimonial profile', 'Set partner preferences and privacy', 'Browse and shortlist matches', 'Express interest', 'Connect when both sides agree'];

export default function Home() {
  return (
    <>
      <section className="hero matrimonial-hero">
        <img src="/media/hero.jpg" className="hero-blur" alt="" aria-hidden="true" />
        <img src="/media/hero.jpg" className="hero-photo" alt="A couple walking together in a flowering garden" decoding="async" />
        <div className="hero-content matrimonial-hero-copy reveal">
          <BrandMark size={84} className="hero-mark" />
          <p className="hero-descriptor">{BRAND.descriptor}</p>
          <h1>Elite Wedding Bells<sup>™</sup></h1>
          <p className="hero-tagline">{BRAND.tagline}</p>
          <p className="hero-regions">{BRAND.regions.map((r, i) => <span key={r}>{r}{i < BRAND.regions.length - 1 && <b>◆</b>}</span>)}</p>
          <p className="hero-desc">A trusted place for individuals and families to create matrimonial profiles, discover suitable matches and take the first step towards a lasting partnership.</p>
          <div className="hero-actions">
            <Button to={ROUTES.createProfile} size="lg">Create Profile <ArrowRight /></Button>
            <Button to={ROUTES.register} variant="light" size="lg">Register</Button>
            <Button to={ROUTES.login} variant="outlineLight" size="lg">Log in</Button>
          </div>
        </div>
        <a href="#how-it-works" className="hero-bottom" aria-label="Scroll to how it works"><ArrowDown /></a>
      </section>

      <section className="biz-section">
        <div className="page-shell"><BizCard /></div>
      </section>

      <section className="section page-shell" id="how-it-works">
        <SectionHeading eyebrow="HOW IT WORKS" title="Elegant, respectful," italic="and private." description="Four steps from creating a profile to making a connection." />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {HOW.map((s, i) => (
            <div key={s.title} className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary"><s.icon size={24} strokeWidth={1.4} /></span>
              <span className="step-number mt-4 block">0{i + 1}</span>
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="page-shell">
          <SectionHeading eyebrow="WHY CHOOSE US" title="Designed around" italic="trust." />
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.title} className="flex gap-5 bg-white p-8">
                <w.icon className="shrink-0 text-gold" size={30} strokeWidth={1.2} />
                <div><h3 className="text-2xl">{w.title}</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{w.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-shell">
        <div className="grid items-start gap-16 md:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="eyebrow text-primary">THE MATCHMAKING PROCESS</span>
            <h2 className="mt-3 text-5xl leading-tight">From first step to <em className="text-primary">first conversation.</em></h2>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground">Every stage is designed to be deliberate, so introductions start with consent on both sides.</p>
            <Button to={ROUTES.register} size="lg" className="mt-7">Begin Your Journey <ArrowRight /></Button>
          </div>
          <ol className="relative space-y-6 border-l border-gold/60 pl-8">
            {PROCESS.map((p, i) => (
              <li key={p} className="relative">
                <span className="absolute -left-[41px] top-0 flex h-5 w-5 items-center justify-center rounded-full border border-gold bg-white text-[12px] text-gold">{i + 1}</span>
                <p className="font-serif text-2xl">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="page-shell max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions," italic="answered." />
          <Accordion items={FAQS.slice(0, 4)} />
          <div className="mt-8 text-center"><Link to={ROUTES.faq} className="inline-flex items-center gap-2 text-xs text-primary">View all questions <ArrowRight size={14} /></Link></div>
        </div>
      </section>

      <section className="newsletter cta-band">
        <div className="page-shell">
          <BrandMark size={64} className="mx-auto" />
          <h2>{BRAND.motto.join(' ◆ ')}</h2>
          <p>Speak to {BRAND.founder.name}, {BRAND.founder.title}, about finding the right match.</p>
          <ContactLines className="contact-lines-row" />
          <Button to={ROUTES.contact} size="lg" className="mt-6"><Mail />Send us a message</Button>
        </div>
      </section>
    </>
  );
}
