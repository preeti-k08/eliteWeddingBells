// Phase 1 is frontend-only. Flip BACKEND_ENABLED when the Express API exists.
export const BACKEND_ENABLED = false;
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
// Route protection is off in Phase 1 so every screen can be reviewed.
export const ENFORCE_AUTH = false;
export const BRAND_NAME = 'Elite Wedding Bells';
// Testing aid: a floating "Visitor / Member preview" switch. On in `npm run dev`;
// in a production build it is off unless VITE_PREVIEW_SWITCH=true. Remove before launch.
export const ENABLE_PREVIEW_SWITCH = import.meta.env.DEV || import.meta.env.VITE_PREVIEW_SWITCH === 'true';
