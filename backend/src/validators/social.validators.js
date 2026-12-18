import { z } from 'zod';

export const interestResponseSchema = z.object({ status: z.enum(['accepted', 'declined']) });
