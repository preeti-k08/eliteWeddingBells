// Brand + contact details supplied by the client (business card artwork).
export const BRAND = {
  name: 'Elite Wedding Bells',
  tagline: 'Where Hearts Meet, Legacies Begin.',
  descriptor: 'International Luxury Matrimonial Bureau',
  regions: ['India', 'Dubai', 'Worldwide'],
  motto: ['Connect', 'Match', 'Celebrate'],
  founder: { name: 'Ravinder Kaur', title: 'Founder & Owner' },
  instagram: { handle: '@elite_weddingbells', url: 'https://www.instagram.com/elite_weddingbells/' },
  facebook: { label: 'Elite Wedding Bells', url: 'https://www.facebook.com/profile.php?id=61597941593275' },
  phones: [
    { kind: 'call', label: 'Call', display: '+91 6009570000', tel: '+916009570000' },
    { kind: 'whatsapp', label: 'WhatsApp', display: '+91 9777777755', tel: '+919777777755', wa: '919777777755' },
    { kind: 'call', label: 'UAE', display: '+971 505983951', tel: '+971505983951' },
  ],
  services: [
    { icon: 'rings', title: 'Elite Matchmaking' },
    { icon: 'gem', title: 'Global Alliances' },
    { icon: 'globe', title: 'Premium Families' },
    { icon: 'heart', title: 'Personalised Service' },
  ],
};
export const WHATSAPP_MESSAGE = 'Hello Elite Wedding Bells, I would like to know more about your matrimonial services. Please get in touch with me.';
export const WHATSAPP_URL = `https://wa.me/${BRAND.phones[1].wa}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
