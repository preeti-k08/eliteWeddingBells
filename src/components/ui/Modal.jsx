import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-ink/50" aria-label="Close dialog" onClick={onClose} />
      <div className="rv-in relative w-full max-w-md bg-white p-7 shadow-soft">
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-ink-muted hover:text-ink"><X size={18} /></button>
        {title && <h2 className="mb-3 text-3xl">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
