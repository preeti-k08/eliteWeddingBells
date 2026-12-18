import mongoose from 'mongoose';

export const User = mongoose.model('User', new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  phoneDigits: { type: String, required: true, unique: true }, // last 10 digits: used for login and duplicate checks
  passwordHash: { type: String, required: true },
  profileFor: { type: String, default: '' },
  emailVerified: { type: Boolean, default: false },
}, { timestamps: true }));
