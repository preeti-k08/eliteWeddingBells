import { Eye } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ENABLE_PREVIEW_SWITCH } from '../../constants/config';

/** Testing aid only. Flips the UI between visitor and logged-in member. No real login happens. */
export default function PreviewSwitch() {
  const { previewMember, setPreviewMember } = useAuth();
  if (!ENABLE_PREVIEW_SWITCH) return null;
  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3 border border-gold/60 bg-white px-3.5 py-2.5 text-[13px] shadow-soft">
      <Eye size={14} className="text-gold" />
      <span className="text-ink-soft">Testing view:</span>
      <div className="flex overflow-hidden border border-border">
        {[['Visitor', false], ['Member', true]].map(([label, val]) => (
          <button key={label} onClick={() => setPreviewMember(val)} aria-pressed={previewMember === val} className={`px-3 py-1 ${previewMember === val ? 'bg-primary text-white' : 'text-ink-soft hover:bg-secondary'}`}>{label}</button>
        ))}
      </div>
    </div>
  );
}
