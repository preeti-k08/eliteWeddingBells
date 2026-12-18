import { Interest, Profile, User } from '../models/index.js';
import { escapeRegex, publicProfile } from '../utils/serializers.js';

const dobYearsAgo = (years) => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toISOString().slice(0, 10);
};

/**
 * Profiles a member may browse: finished profiles (name, gender, date of birth) whose owner
 * made them visible. "Only members I have expressed interest in" is honoured here.
 */
export async function findProfiles(viewer, filters = {}, { gender } = {}) {
  const owners = await Interest.find({ to: viewer._id }).distinct('from');
  const and = [
    { user: { $ne: viewer._id } },
    { 'data.fullName': { $ne: '' } }, { 'data.gender': { $ne: '' } }, { 'data.dob': { $ne: '' } },
    { $or: [{ 'data.visibility': 'members' }, { 'data.visibility': 'interest', user: { $in: owners } }] },
  ];
  const g = gender || { bride: 'Female', groom: 'Male' }[filters.lookingFor];
  if (g) and.push({ 'data.gender': g });
  const ageMin = Number(filters.ageMin), ageMax = Number(filters.ageMax);
  if (ageMin > 0) and.push({ 'data.dob': { $lte: dobYearsAgo(ageMin) } });
  if (ageMax > 0) and.push({ 'data.dob': { $gt: dobYearsAgo(ageMax + 1) } });
  for (const k of ['education', 'profession', 'religion', 'motherTongue', 'maritalStatus', 'diet']) if (filters[k]) and.push({ [`data.${k}`]: filters[k] });
  if (filters.community) and.push({ 'data.community': new RegExp(escapeRegex(filters.community), 'i') });
  if (filters.location) {
    const r = new RegExp(escapeRegex(filters.location), 'i');
    and.push({ $or: [{ 'data.city': r }, { 'data.state': r }, { 'data.country': r }] });
  }
  if (filters.q) {
    const r = new RegExp(escapeRegex(filters.q), 'i');
    and.push({ $or: ['city', 'state', 'profession', 'education', 'fullName'].map((f) => ({ [`data.${f}`]: r })) });
  }
  const sort = filters.sort === 'age-asc' ? { 'data.dob': -1 } : filters.sort === 'age-desc' ? { 'data.dob': 1 } : { updatedAt: -1 };
  const docs = await Profile.find({ $and: and }).sort(sort).limit(60);
  const users = new Map((await User.find({ _id: { $in: docs.map((d) => d.user) } })).map((u) => [String(u._id), u]));
  const items = await Promise.all(docs.map((d) => publicProfile(d, users.get(String(d.user)), viewer._id)));
  return { items, total: items.length };
}
