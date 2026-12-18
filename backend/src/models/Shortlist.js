import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  profile: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true },
}, { timestamps: true });
schema.index({ user: 1, profile: 1 }, { unique: true });

export const Shortlist = mongoose.model('Shortlist', schema);
