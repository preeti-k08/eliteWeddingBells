import { z } from 'zod';

export const digits = (s) => String(s).replace(/\D/g, '').slice(-10);

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(80),
  email: z.string().trim().email('Enter a valid email address.').max(120),
  phone: z.string().trim().refine((v) => digits(v).length === 10, 'Enter a valid 10-digit mobile number.'),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(72),
  profileFor: z.string().max(40).optional().default(''),
});

export const loginSchema = z.object({
  identifier: z.string().trim().min(3).max(120),
  password: z.string().min(1).max(72),
  remember: z.boolean().optional(),
});

export const otpSchema = z.object({ code: z.string().trim().regex(/^\d{6}$/, 'Enter the 6 digit code.') });

export const firstError = (err) => err.issues?.[0]?.message || 'Please check the details and try again.';
