import { request, requestList } from './api';

export const matchService = {
  recommended: () => requestList('/matches'),
  shortlisted: () => requestList('/shortlist'),
  shortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'POST' }),
  unshortlist: (profileId) => request(`/shortlist/${profileId}`, { method: 'DELETE' }),
};
