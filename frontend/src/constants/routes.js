export const ROUTES = {
  home: '/',
  register: '/register',
  login: '/login',
  verifyEmail: '/verify-email',
  browse: '/browse',
  profile: (id = ':id') => `/profiles/${id}`,
  createProfile: '/create-profile',
  dashboard: '/dashboard',
  myProfile: '/dashboard/my-profile',
  editProfile: '/dashboard/edit-profile',
  myMatches: '/dashboard/matches',
  shortlisted: '/dashboard/shortlisted',
  interests: '/dashboard/interests',
  settings: '/dashboard/settings',
  plans: '/plans',
  about: '/about',
  contact: '/contact',
  faq: '/faq',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
};

export const MAIN_NAV = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Find a Match', to: ROUTES.browse },
  { label: 'Membership', to: ROUTES.plans },
  { label: 'About Us', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
];

export const DASHBOARD_NAV = [
  { label: 'Overview', to: ROUTES.dashboard, icon: 'LayoutDashboard' },
  { label: 'My Profile', to: ROUTES.myProfile, icon: 'UserRound' },
  { label: 'Edit Profile', to: ROUTES.editProfile, icon: 'PenLine' },
  { label: 'My Matches', to: ROUTES.myMatches, icon: 'HeartHandshake' },
  { label: 'Shortlisted', to: ROUTES.shortlisted, icon: 'Bookmark' },
  { label: 'Interests', to: ROUTES.interests, icon: 'Send' },
  { label: 'Account Settings', to: ROUTES.settings, icon: 'Settings' },
];
