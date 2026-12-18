import { z } from 'zod';
import { TEXT_FIELDS } from '../models/index.js';

const long = new Set(['about', 'prefNotes']);

export const profileSchema = z.object({
  creator: z.object({ relation: z.string().max(40).default('') }).default({ relation: '' }),
  // `photo` (a link) is ignored here: photos change only through the upload route.
  profile: z.object({
    ...Object.fromEntries(TEXT_FIELDS.map((k) => [k, z.string().max(long.has(k) ? 2000 : 200).default('')])),
    hidePhotoUntilInterest: z.boolean().default(false),
  }),
});

export const SEARCH_KEYS = ['q', 'lookingFor', 'ageMin', 'ageMax', 'location', 'education', 'profession', 'religion', 'community', 'motherTongue', 'maritalStatus', 'diet', 'sort'];
