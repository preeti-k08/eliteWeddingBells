import { Interest } from '../models/index.js';

export const ageOf = (dob) => {
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) age -= 1;
  return age;
};

export const photoUrl = (name) => (name ? `/api/photos/${name}` : '');
export const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const accountOf = (u) => ({
  id: String(u._id),
  displayName: u.fullName,
  firstName: u.fullName.split(/\s+/)[0],
  email: u.email,
  phone: u.phone,
  emailVerified: Boolean(u.emailVerified),
  plan: 'Free plan',
  memberSince: u.createdAt.toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
});

/** The form shape the website expects for your own profile. */
export function ownProfile(doc) {
  const { photo, ...rest } = doc.data.toObject();
  return { creator: { relation: doc.creator?.relation || '' }, profile: { ...rest, photo: photoUrl(photo) } };
}

/** True when `viewerId` may see this profile at all. */
export async function canView(doc, viewerId) {
  if (String(doc.user) === String(viewerId)) return true;
  const v = doc.data.visibility;
  if (v === 'members') return true;
  if (v === 'interest') return Boolean(await Interest.exists({ from: doc.user, to: viewerId }));
  return false;
}

/** What other members see. Photo and contact details follow the owner's privacy choices. */
export async function publicProfile(doc, owner, viewerId) {
  const d = doc.data;
  const mine = String(doc.user) === String(viewerId);
  const accepted = !mine && Boolean(await Interest.exists({ status: 'accepted', $or: [{ from: viewerId, to: doc.user }, { from: doc.user, to: viewerId }] }));
  const showPhoto = mine || !d.hidePhotoUntilInterest || accepted;
  const showContact = mine || d.contactVisibility === 'members' || (d.contactVisibility === 'accepted' && accepted);
  return {
    id: String(doc._id),
    displayName: d.fullName,
    age: ageOf(d.dob),
    height: d.heightCm ? `${d.heightCm} cm` : '',
    maritalStatus: d.maritalStatus, motherTongue: d.motherTongue, religion: d.religion, community: d.community, diet: d.diet,
    city: d.city, state: d.state, country: d.country,
    education: d.education, institution: d.institution, profession: d.profession, employer: d.employer, income: d.annualIncome,
    familyType: d.familyType, father: d.fatherOccupation, mother: d.motherOccupation, siblings: d.siblings,
    createdBy: doc.creator?.relation === 'self' ? 'Self' : (doc.creator?.relation || ''),
    about: d.about,
    prefAge: [d.prefAgeMin, d.prefAgeMax].filter(Boolean).join(' – '),
    prefReligion: d.prefReligion, prefCommunity: d.prefCommunity, prefEducation: d.prefEducation, prefLocation: d.prefLocation,
    photoUrl: showPhoto ? photoUrl(d.photo) : '',
    ...(showContact && owner ? { phone: owner.phone, email: owner.email } : {}),
  };
}
