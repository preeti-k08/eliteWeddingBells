/**
 * TESTING ONLY. Creates two ready-to-use members (already email-verified, profile filled in) so you can
 * log in without registering. They live in the same database as real users: remove them before launch.
 *
 *   npm run seed:test            create (or reset the password of) the test members
 *   npm run seed:test:remove     delete them and everything they own
 *
 * Password: TEST_USER_PASSWORD from .env, otherwise a random one is generated and printed once.
 */
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from '../src/config/db.js';
import { Interest, Otp, Profile, Shortlist, User } from '../src/models/index.js';
import { deletePhoto } from '../src/utils/photos.js';

const common = {
  maritalStatus: 'Never married', motherTongue: 'Hindi', diet: 'Vegetarian', smoking: 'No', drinking: 'No',
  about: 'This is a test profile used to try out the website. It is not a real person.',
  education: "Master's degree", institution: 'Delhi University', profession: 'Information technology', employer: 'Test company', annualIncome: '₹14 – 18 lakh per year',
  familyType: 'Nuclear family', familyValues: 'Moderate', fatherOccupation: 'Retired', motherOccupation: 'Homemaker', siblings: '1 sibling',
  religion: 'Hindu', community: 'Open', manglik: 'No', country: 'India', relocate: 'Yes',
  prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Bachelor's degree", prefProfession: 'Any', prefLocation: 'Metro cities', prefNotes: 'Test profile.',
  visibility: 'members', contactVisibility: 'accepted',
};
const TEST_USERS = [
  { fullName: 'Test Bride', email: 'test.bride@example.com', phone: '+91 90000 00001', profile: { ...common, fullName: 'Test Bride', gender: 'Female', dob: '1997-03-12', heightCm: '165', state: 'Delhi', city: 'New Delhi', prefAgeMin: '27', prefAgeMax: '33' } },
  { fullName: 'Test Groom', email: 'test.groom@example.com', phone: '+91 90000 00002', profile: { ...common, fullName: 'Test Groom', gender: 'Male', dob: '1994-08-21', heightCm: '178', state: 'Maharashtra', city: 'Mumbai', prefAgeMin: '24', prefAgeMax: '30' } },
];
const digits = (s) => s.replace(/\D/g, '').slice(-10);

function makePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  return Array.from({ length: 12 }, () => chars[crypto.randomInt(chars.length)]).join('');
}

async function remove() {
  const users = await User.find({ email: { $in: TEST_USERS.map((t) => t.email) } });
  const ids = users.map((u) => u._id);
  const profiles = await Profile.find({ user: { $in: ids } });
  for (const p of profiles) await deletePhoto(p.data.photo);
  await Promise.all([
    Interest.deleteMany({ $or: [{ from: { $in: ids } }, { to: { $in: ids } }] }),
    Shortlist.deleteMany({ $or: [{ user: { $in: ids } }, { profile: { $in: profiles.map((p) => p._id) } }] }),
    Otp.deleteMany({ user: { $in: ids } }),
    Profile.deleteMany({ user: { $in: ids } }),
    User.deleteMany({ _id: { $in: ids } }),
  ]);
  console.log(`Removed ${users.length} test member(s).`);
}

async function create() {
  const password = process.env.TEST_USER_PASSWORD || makePassword();
  if (password.length < 8) throw new Error('TEST_USER_PASSWORD must be at least 8 characters.');
  const passwordHash = await bcrypt.hash(password, 12);
  for (const t of TEST_USERS) {
    const user = await User.findOneAndUpdate(
      { email: t.email },
      { fullName: t.fullName, email: t.email, phone: t.phone, phoneDigits: digits(t.phone), passwordHash, profileFor: 'self', emailVerified: true },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
    );
    const doc = (await Profile.findOne({ user: user._id })) || new Profile({ user: user._id });
    doc.creator = { relation: 'self' };
    Object.assign(doc.data, t.profile);
    await doc.save();
  }
  console.log('\nTest members are ready (email already verified):\n');
  for (const t of TEST_USERS) console.log(`  ${t.email}`);
  console.log(`\n  Password: ${password}\n\nRemove them before launch: npm run seed:test:remove\n`);
}

try {
  await connectDb();
  await (process.argv.includes('--remove') ? remove() : create());
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
