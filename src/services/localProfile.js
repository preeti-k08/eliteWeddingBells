/** DEMO ONLY: each account's matrimonial profile, kept in this browser. */
import { currentAccount } from './localAuth';

const key = () => `ewb_profile_${currentAccount().email.toLowerCase()}`;

/** Shrinks a chosen photo to a small data URL so it fits in localStorage. */
async function toDataUrl(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 480 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export function loadProfile() {
  try { return JSON.parse(localStorage.getItem(key())); } catch { return null; }
}

export async function saveProfile({ creator, profile }) {
  const photo = profile.photo instanceof Blob ? await toDataUrl(profile.photo) : profile.photo;
  const data = { creator, profile: { ...profile, photo } };
  localStorage.setItem(key(), JSON.stringify(data));
  return data;
}
