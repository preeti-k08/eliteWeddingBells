// Modules are imported inside the try block so a missing .env value shows a short message, not a stack trace.
try {
  const [{ default: app }, { connectDb }, { env }] = await Promise.all([import('./app.js'), import('./config/db.js'), import('./config/env.js')]);
  await connectDb();
  app.listen(env.port, () => console.log(`API running on port ${env.port}`));
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
