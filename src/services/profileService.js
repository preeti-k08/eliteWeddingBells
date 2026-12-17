import { request, requestList } from './api';
import { isDemo, later } from './demo';
import { loadProfile, saveProfile } from './localProfile';
import { DEMO_PROFILES } from '../data/demoData';

const has = (hay, needle) => !needle || String(hay || '').toLowerCase().includes(String(needle).toLowerCase());

function demoSearch(f = {}) {
  let items = DEMO_PROFILES.filter((p) => (
    (!f.ageMin || p.age >= Number(f.ageMin)) && (!f.ageMax || p.age <= Number(f.ageMax))
    && has(`${p.city} ${p.state} ${p.country}`, f.location)
    && (!f.education || p.education === f.education) && (!f.profession || p.profession === f.profession)
    && (!f.religion || p.religion === f.religion) && has(p.community, f.community)
    && (!f.motherTongue || p.motherTongue === f.motherTongue) && (!f.maritalStatus || p.maritalStatus === f.maritalStatus)
    && (!f.diet || p.diet === f.diet)
    && has(`${p.city} ${p.state} ${p.profession} ${p.education} ${p.displayName}`, f.q)
  ));
  if (f.sort === 'age-asc') items = [...items].sort((a, b) => a.age - b.age);
  if (f.sort === 'age-desc') items = [...items].sort((a, b) => b.age - a.age);
  return { items, total: items.length };
}

export const profileService = {
  search: (filters) => (isDemo() ? later(demoSearch(filters)) : requestList('/profiles', { params: filters })),
  getById: (id) => (isDemo() ? later(DEMO_PROFILES.find((p) => p.id === String(id)) || null) : request(`/profiles/${id}`)),
  getMine: () => (isDemo() ? later(loadProfile()) : request('/profiles/me')),
  create: (payload) => (isDemo() ? saveProfile(payload) : request('/profiles', { method: 'POST', body: payload })),
  update: (payload) => (isDemo() ? saveProfile(payload) : request('/profiles/me', { method: 'PUT', body: payload })),
};
