import { Router } from 'express';
import { getById, getMine, matches, removePhoto, saveMine, search, servePhoto, uploadPhoto } from '../controllers/profile.controller.js';
import { photoUpload } from '../middleware/upload.js';

/** Mounted behind requireUser (see routes/index.js). Order matters: /me must come before /:id. */
export const profiles = Router();
profiles.get('/', search);
profiles.get('/me', getMine);
profiles.put('/me', saveMine);
profiles.post('/me/photo', photoUpload, uploadPhoto);
profiles.delete('/me/photo', removePhoto);
profiles.get('/:id', getById);

export const matchesRouter = Router();
matchesRouter.get('/', matches);

export const photos = Router();
photos.get('/:name', servePhoto);
