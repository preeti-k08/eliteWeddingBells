import mongoose from 'mongoose';

/** Text fields of a matrimonial profile (same names as the website form). */
export const TEXT_FIELDS = [
  'fullName', 'gender', 'dob', 'maritalStatus',
  'heightCm', 'motherTongue', 'diet', 'smoking', 'drinking', 'about',
  'education', 'institution', 'profession', 'employer', 'annualIncome',
  'familyType', 'familyValues', 'fatherOccupation', 'motherOccupation', 'siblings',
  'religion', 'community', 'subCommunity', 'gotra', 'manglik', 'birthTime', 'birthPlace',
  'country', 'state', 'city', 'relocate',
  'prefAgeMin', 'prefAgeMax', 'prefReligion', 'prefCommunity', 'prefEducation', 'prefProfession', 'prefLocation', 'prefNotes',
  'visibility', 'contactVisibility',
];

const fields = Object.fromEntries(TEXT_FIELDS.map((k) => [k, { type: String, default: '' }]));

export const Profile = mongoose.model('Profile', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  creator: { relation: { type: String, default: '' } },
  data: { ...fields, hidePhotoUntilInterest: { type: Boolean, default: false }, photo: { type: String, default: '' } },
}, { timestamps: true }));
