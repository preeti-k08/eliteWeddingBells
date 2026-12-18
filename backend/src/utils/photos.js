import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { env } from '../config/env.js';

/** Photos live on this server's disk (default backend/uploads, or UPLOADS_DIR). Back this folder up. */
export const UPLOADS = env.uploadsDir || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'uploads');
export const PHOTO_NAME = /^[a-f0-9]{32}\.jpg$/;
export const photoPath = (name) => path.join(UPLOADS, name);

/** Checks the upload really is a JPG/PNG/WebP image, shrinks it and stores it under a random name. */
export async function savePhoto(buffer) {
  const meta = await sharp(buffer).metadata();
  if (!['jpeg', 'png', 'webp'].includes(meta.format)) throw new Error('Unsupported image');
  const image = await sharp(buffer).rotate().resize(900, 900, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82 }).toBuffer();
  const name = `${crypto.randomBytes(16).toString('hex')}.jpg`;
  await fs.mkdir(UPLOADS, { recursive: true });
  await fs.writeFile(photoPath(name), image);
  return name;
}

export const deletePhoto = (name) => (name ? fs.rm(photoPath(name), { force: true }) : Promise.resolve());
