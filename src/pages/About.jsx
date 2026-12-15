import { ArrowRight, Shield, HeartHandshake, Handshake, Gem, Globe, Heart, Users, MessageCircle } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import ContactLines from '../components/ui/ContactLines';
import Button from '../components/ui/Button';
import { BRAND, WHATSAPP_URL } from '../constants/brand';
import { ROUTES } from '../constants/routes';

const Rings = ({ size = 24, strokeWidth = 1.6, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} {...props}><circle cx="9" cy="14" r="5.5" /><circle cx="15.5" cy="14" r="5.5" /><path d="M7 5.5l1.2-2h2.6l1.2 2" /></svg>
);

const OFFER = [
  { icon: Rings, title: 'Elite Matchmaking', text: 'Carefully considered introductions based on your profile, values and partner preferences.' },
  { icon: Globe, title: 'Global Alliances', text: 'Families in India, Dubai and across the world, brought together through one trusted bureau.' },
  { icon: Gem, title: 'Premium Families', text: 'A respectful, private space for families who value tradition, standing and discretion.' },
  { icon: Heart, title: 'Personalised Service', text: 'You are guided personally from creating your profile to your first introduction.' },
];
const VALUES = [
  { icon: Handshake, title: 'Trust', text: 'Clear rules, honest profiles and respectful communication from the first step.' },
  { icon: Shield, title: 'Privacy', text: 'Members decide who can see their profile and when contact details are shared.' },
  { icon: HeartHandshake, title: 'Meaningful connections', text: 'Introductions are intentional and begin with mutual interest, not pressure.' },
];

export default function About() {
  const { founder, motto } = BRAND;
  return (
    <>
      <PageHeader eyebrow="ABOUT US" title="About Us" description={`${BRAND.name} · ${BRAND.descriptor}`} />

      <section className="section page-shell about-story">
        <div className="about-crest" aria-hidden="true" />
        <div className="planning-copy">
          <span className="eyebrow text-primary">OUR STORY</span>
          <h2>Where hearts meet,<br /><em>legacies begin.</em></h2>
          <p>{BRAND.name} is an international luxury matrimonial bureau serving families in India, Dubai and around the world. We are a matchmaking bureau, not a wedding-planning service: our work is to help adults and their families find suitable marriage partners in a respectful, private and well-organised way.</p>
          <p className="mt-5">Every introduction is made with care. Profiles are created thoughtfully, preferences are respected, and each family decides at its own pace. Our promise is simple: <strong>{motto.join(' • ')}</strong>.</p>
          <div className="about-chips"><span>International bureau</span><span>India</span><span>Dubai</span><span>Worldwide</span></div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="page-shell">
          <SectionHeading eyebrow="WHAT WE OFFER" title="Matchmaking with a" italic="personal touch." />
          <div className="about-offer">
            {OFFER.map((o) => <div key={o.title}><o.icon size={34} strokeWidth={1.4} /><h3>{o.title}</h3><p>{o.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section page-shell">
        <SectionHeading eyebrow="FOR INDIVIDUALS AND FAMILIES" title="Made for the way" italic="marriages are arranged." />
        <div className="about-two">
          <div><Users size={30} strokeWidth={1.3} /><h3>For individuals</h3><p>Create your own profile, set your partner preferences, search at your own pace and decide when to express interest.</p></div>
          <div><Users size={30} strokeWidth={1.3} /><h3>For parents and family</h3><p>Create a profile on behalf of a son, daughter, brother, sister or relative. The family member’s details and your relationship to them are recorded separately.</p></div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="page-shell">
          <SectionHeading eyebrow="OUR VALUES" title="What we" italic="stand for." />
          <div className="steps">
            {VALUES.map((v) => <div key={v.title}><v.icon size={28} strokeWidth={1.3} className="mx-auto text-primary" /><h3>{v.title}</h3><p>{v.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section page-shell">
        <div className="about-founder">
          <div>
            <span className="eyebrow">MEET THE FOUNDER</span>
            <h2>{founder.name}</h2>
            <p className="about-role">{founder.title}</p>
            <p>Reach the bureau directly. Speak to us about your family, your expectations and how we can help you begin.</p>
            <ContactLines />
          </div>
          <div className="about-founder-cta">
            <Button to={ROUTES.register} size="lg">Create Your Profile <ArrowRight /></Button>
            <a className="about-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
