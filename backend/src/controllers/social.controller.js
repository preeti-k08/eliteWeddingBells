import mongoose from 'mongoose';
import { Interest, Profile, Shortlist, User } from '../models/index.js';
import { canView, publicProfile } from '../utils/serializers.js';
import { interestResponseSchema } from '../validators/social.validators.js';

const ago = (date) => {
  const mins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (mins < 60) return 'just now';
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return 'today';
  const days = Math.floor(hrs / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
};

export const validId = (req, res, next) => (mongoose.isValidObjectId(req.params.id) ? next() : res.status(404).json({ message: 'Not found.' }));

/** A profile another member can act on (shortlist / interest): it exists, is not yours and is visible to you. */
async function actionable(req) {
  const doc = await Profile.findById(req.params.id);
  return doc && String(doc.user) !== String(req.user._id) && (await canView(doc, req.user._id)) ? doc : null;
}

export async function listShortlist(req, res) {
  const rows = await Shortlist.find({ user: req.user._id }).sort({ createdAt: -1 });
  const docs = await Profile.find({ _id: { $in: rows.map((r) => r.profile) } });
  const users = new Map((await User.find({ _id: { $in: docs.map((d) => d.user) } })).map((u) => [String(u._id), u]));
  const items = [];
  for (const d of docs) if (await canView(d, req.user._id)) items.push(await publicProfile(d, users.get(String(d.user)), req.user._id));
  res.json({ items, total: items.length });
}

export async function addShortlist(req, res) {
  const doc = await actionable(req);
  if (!doc) return res.status(404).json({ message: 'Profile not found.' });
  await Shortlist.updateOne({ user: req.user._id, profile: doc._id }, {}, { upsert: true });
  res.json({ ok: true });
}

export async function removeShortlist(req, res) {
  await Shortlist.deleteOne({ user: req.user._id, profile: req.params.id });
  res.json({ ok: true });
}

/** Turns interest records into the rows the dashboard shows; `other` is the member on the far side. */
async function interestRows(interests, other) {
  const ids = interests.map((i) => i[other]);
  const [profiles, users] = await Promise.all([Profile.find({ user: { $in: ids } }), User.find({ _id: { $in: ids } })]);
  const byProfile = new Map(profiles.map((p) => [String(p.user), p]));
  const byUser = new Map(users.map((u) => [String(u._id), u]));
  return interests.map((i) => {
    const p = byProfile.get(String(i[other]));
    return { id: String(i._id), profileId: p ? String(p._id) : null, profileName: p?.data.fullName || byUser.get(String(i[other]))?.fullName || 'Member', status: i.status, sentAt: ago(i.createdAt) };
  });
}

export async function sentInterests(req, res) {
  const items = await interestRows(await Interest.find({ from: req.user._id }).sort({ createdAt: -1 }), 'to');
  res.json({ items, total: items.length });
}

export async function receivedInterests(req, res) {
  const items = await interestRows(await Interest.find({ to: req.user._id }).sort({ createdAt: -1 }), 'from');
  res.json({ items, total: items.length });
}

export async function sendInterest(req, res) {
  const doc = await actionable(req);
  if (!doc) return res.status(404).json({ message: 'Profile not found.' });
  if (!(await Profile.exists({ user: req.user._id, 'data.fullName': { $ne: '' } }))) return res.status(400).json({ message: 'Create your own profile before expressing interest.' });
  try {
    await Interest.create({ from: req.user._id, to: doc.user });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'You have already sent interest to this member.' });
    throw err;
  }
  res.status(201).json({ ok: true });
}

export async function respondToInterest(req, res) {
  const parsed = interestResponseSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Invalid response.' });
  const done = await Interest.findOneAndUpdate({ _id: req.params.id, to: req.user._id, status: 'pending' }, { status: parsed.data.status });
  if (!done) return res.status(404).json({ message: 'Interest not found.' });
  res.json({ ok: true });
}
