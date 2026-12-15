import { request, requestList } from './api';
import { isDemo, later } from './demo';
import { DEMO_PROFILES, DEMO_SHORTLIST_IDS } from '../data/demoData';

export const matchService = {
  recommended: () => (isDemo() ? later({ items: DEMO_PROFILES, total: DEMO_PROFILES.length }) : requestList('/matches')),
  shortlisted: () => {
    if (!isDemo()) return requestList('/shortlist');
    const items = DEMO_PROFILES.filter((p) => DEMO_SHORTLIST_IDS.includes(p.id));
    return later({ items, total: items.length });
  },
  shortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'POST' }),
  unshortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'DELETE' }),
};
