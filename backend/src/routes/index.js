import { Router } from 'express';
import { requireUser, requireVerified } from '../middleware/auth.js';
import authRoutes from './auth.routes.js';
import { matchesRouter, photos, profiles } from './profile.routes.js';
import { interests, shortlist } from './social.routes.js';

const router = Router();
router.get('/health', (_req, res) => res.json({ ok: true }));
router.use('/auth', authRoutes);
// Everything below needs a logged-in member whose email is verified.
const member = [requireUser, requireVerified];
router.use('/profiles', ...member, profiles);
router.use('/matches', ...member, matchesRouter);
router.use('/photos', ...member, photos);
router.use('/shortlist', ...member, shortlist);
router.use('/interests', ...member, interests);

export default router;
