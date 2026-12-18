import multer from 'multer';

/** Keeps one image (max 5 MB) in memory; controllers/profile.controller.js validates and stores it. */
export const photoUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } }).single('photo');
