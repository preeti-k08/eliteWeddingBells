/**
 * SAMPLE PLANS — for preview only. The client has not confirmed names, prices or features.
 * Replace these values with the real plans before launch. A null price renders as "Price to be confirmed".
 */
export const PLANS = [
  {
    id: 'free', name: 'Free', tagline: 'Start your search', price: '₹0', duration: 'Free forever', free: true,
    features: ['Create your profile', 'Browse limited profile previews', 'Shortlist up to 5 profiles', 'Send up to 3 interests a month', 'Basic partner preferences'],
  },
  {
    id: 'premium', name: 'Premium', tagline: 'Most popular', price: '₹14,999', duration: 'per 3 months (sample)', popular: true,
    features: ['Everything in Free', 'View full profile details', 'Unlimited shortlisting', 'Send and receive unlimited interests', 'See contact details after mutual interest', 'Priority profile visibility'],
  },
  {
    id: 'elite', name: 'Elite', tagline: 'Personalised service', price: '₹24,999', duration: 'per 6 months (sample)',
    features: ['Everything in Premium', 'Dedicated relationship manager', 'Hand-picked match recommendations', 'Family-to-family introductions', 'Global alliances: India, Dubai and worldwide', 'Confidential profile handling'],
  },
  {
    id: 'exclusive', name: 'Exclusive', tagline: 'Unlimited, white-glove service', price: '₹49,999', duration: 'Unlimited validity (sample)',
    features: ['Everything in Elite', 'Unlimited access until you find your match', 'Senior relationship manager, priority support', 'Private, confidential match search', 'Personal meeting coordination with families', 'Global alliances: India, Dubai and worldwide'],
  },
];
