import { ENABLE_PREVIEW_SWITCH } from '../constants/config';

/** True only while the "Member" testing switch is on. Demo data is never served otherwise. */
export const isDemo = () => ENABLE_PREVIEW_SWITCH && typeof localStorage !== 'undefined' && localStorage.getItem('ewb_preview_member') === '1';
export const later = (v) => Promise.resolve(v);
