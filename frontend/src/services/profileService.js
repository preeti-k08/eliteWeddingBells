import { request, requestList, upload } from './api';

export const profileService = {
  search: (filters) => requestList('/profiles', { params: filters }),
  getById: (id) => request(`/profiles/${id}`).catch((err) => { if (err.status === 404) return null; throw err; }),
  getMine: () => request('/profiles/me'),
  /** Saves the form, then handles the photo separately (it is a file, not text). */
  async save({ creator, profile }) {
    const { photo, ...fields } = profile;
    const saved = await request('/profiles/me', { method: 'PUT', body: { creator, profile: fields } });
    if (photo instanceof File) saved.profile.photo = (await upload('/profiles/me/photo', 'photo', photo)).photo;
    else if (!photo && saved.profile.photo) { await request('/profiles/me/photo', { method: 'DELETE' }); saved.profile.photo = ''; }
    return saved;
  },
};
