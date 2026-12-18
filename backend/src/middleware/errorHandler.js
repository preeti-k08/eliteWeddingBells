export const notFound = (_req, res) => res.status(404).json({ message: 'Not found.' });

/** Last resort: never leak stack traces to the browser. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'Image is too large. Maximum size is 5 MB.' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid request.' });
  console.error(err.message);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
}
