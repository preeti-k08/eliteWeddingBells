import mongoose from 'mongoose';
import { Profile, TEXT_FIELDS, User } from '../models/index.js';
import { findProfiles } from '../services/search.service.js';
import { canView, ownProfile, photoUrl, publicProfile } from '../utils/serializers.js';
import { PHOTO_NAME, deletePhoto, photoPath, savePhoto } from '../utils/photos.js';
import { SEARCH_KEYS, profileSchema } from '../validators/profile.validators.js';

const str = (v) => (typeof v === 'string' ? v.trim().slice(0, 100) : '');
const mineOrNew = async (userId) => (await Profile.findOne({ user: userId })) || new Profile({ user: userId });

export async function search(req, res) {
  const filters = Object.fromEntries(SEARCH_KEYS.map((k) => [k, str(req.query[k])]));
  res.json(await findProfiles(req.user, filters));
}

/** Matches = profiles of the opposite gender to the member's own profile. */
export async function matches(req, res) {
  const mine = await Profile.findOne({ user: req.user._id });
  const gender = { Female: 'Male', Male: 'Female' }[mine?.data.gender];
  res.json(gender ? await findProfiles(req.user, {}, { gender }) : { items: [], total: 0 });
}

export async function getMine(req, res) {
  const doc = await Profile.findOne({ user: req.user._id });
  res.json(doc ? ownProfile(doc) : null);
}

export async function saveMine(req, res) {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Some profile details are not valid.' });
  const { creator, profile } = parsed.data;
  const doc = await mineOrNew(req.user._id);
  doc.creator = creator;
  for (const k of TEXT_FIELDS) doc.data[k] = profile[k];
  doc.data.hidePhotoUntilInterest = profile.hidePhotoUntilInterest;
  await doc.save();
  res.json(ownProfile(doc));
}

export async function getById(req, res) {
  const notFound = () => res.status(404).json({ message: 'Profile not found.' });
  if (!mongoose.isValidObjectId(req.params.id)) return notFound();
  const doc = await Profile.findById(req.params.id);
  if (!doc || !doc.data.fullName || !(await canView(doc, req.user._id))) return notFound();
  res.json(await publicProfile(doc, await User.findById(doc.user), req.user._id));
}

export async function uploadPhoto(req, res) {
  if (!req.file) return res.status(400).json({ message: 'Please choose an image.' });
  let name;
  try {
    name = await savePhoto(req.file.buffer);
  } catch {
    return res.status(400).json({ message: 'Please choose a JPG, PNG or WebP image.' });
  }
  const doc = await mineOrNew(req.user._id);
  const old = doc.data.photo;
  doc.data.photo = name;
  await doc.save();
  await deletePhoto(old);
  res.json({ photo: photoUrl(name) });
}

export async function removePhoto(req, res) {
  const doc = await Profile.findOne({ user: req.user._id });
  if (doc?.data.photo) {
    await deletePhoto(doc.data.photo);
    doc.data.photo = '';
    await doc.save();
  }
  res.json({ photo: '' });
}

/** Photos are not public files: each request is checked against the owner's privacy settings. */
export async function servePhoto(req, res) {
  if (!PHOTO_NAME.test(req.params.name)) return res.status(404).end();
  const doc = await Profile.findOne({ 'data.photo': req.params.name });
  if (!doc || !(await canView(doc, req.user._id))) return res.status(404).end();
  if (!(await publicProfile(doc, null, req.user._id)).photoUrl) return res.status(404).end();
  res.set('Cache-Control', 'private, max-age=300').sendFile(photoPath(req.params.name));
}
