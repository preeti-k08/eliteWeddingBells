import { Router } from 'express';
import { login, logout, me, register, sendOtp, verifyOtp } from '../controllers/auth.controller.js';
import { requireUser } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';

const router = Router();
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/logout', logout);
router.post('/otp/send', authLimiter, requireUser, sendOtp);
router.post('/otp/verify', authLimiter, requireUser, verifyOtp);
router.get('/me', requireUser, me);

export default router;
