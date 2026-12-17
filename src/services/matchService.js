import { request, requestList } from './api';
import { isDemo, later } from './demo';
import { DEMO_PROFILES } from '../data/demoData';

export const matchService = {
  recommended: () => (isDemo() ? later({ items: DEMO_PROFILES, total: DEMO_PROFILES.length }) : requestList('/matches')),
  shortlisted: () => requestList('/shortlist'),
  shortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'POST' }),
  unshortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'DELETE' }),
};
