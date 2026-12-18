import { Info } from 'lucide-react';

export default function Notice({ children, tone = 'info', className = '' }) {
  const tones = { info: 'border-accent-300 bg-accent-100/60 text-ink-soft', success: 'border-green-300 bg-green-50 text-green-900', error: 'border-red-300 bg-red-50 text-red-900' };
  return (
    <div role="status" className={`flex gap-2.5 rounded-sm border px-4 py-3 text-sm ${tones[tone]} ${className}`}>
      <Info size={18} className="mt-0.5 shrink-0 text-accent-600" />
      <div>{children}</div>
    </div>
  );
}

export const BACKEND_NOTICE = 'Phase 1 preview: the form is validated in your browser, but nothing is sent or saved because the backend is not connected yet.';
