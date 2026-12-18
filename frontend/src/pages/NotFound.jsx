import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="page-shell py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-accent-600">404</p>
      <h1 className="mt-2 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-ink-soft">The page you are looking for does not exist.</p>
      <Button to="/" className="mt-6">Back to home</Button>
    </div>
  );
}
