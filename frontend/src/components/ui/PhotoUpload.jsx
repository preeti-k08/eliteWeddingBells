import { useEffect, useId, useRef, useState } from 'react';
import { Camera, Trash2, UserRound } from 'lucide-react';

const TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_MB = 5;

/** Profile photo picker. Frontend only: previews the chosen file in the browser, nothing is uploaded (Phase 2: send to the API). */
export default function PhotoUpload({ value, onChange, label = 'Profile photo', compact = false }) {
  const id = useId();
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!value) { setPreview(''); return undefined; }
    if (typeof value === 'string') { setPreview(value); return undefined; } // already saved
    const url = URL.createObjectURL(value);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  const pick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!TYPES.includes(file.type)) return setError('Please choose a JPG, PNG or WebP image.');
    if (file.size > MAX_MB * 1024 * 1024) return setError(`Image is too large. Maximum size is ${MAX_MB} MB.`);
    setError('');
    onChange(file);
  };

  return (
    <div className={`photo-upload${compact ? ' photo-upload-compact' : ''}`}>
      <div className="photo-frame" aria-hidden={!preview}>
        {preview ? <img src={preview} alt="Selected profile preview" /> : <UserRound size={56} strokeWidth={1.1} />}
      </div>
      <div className="photo-info">
        <label htmlFor={id} className="photo-label">{label} <span>(optional)</span></label>
        <p className="photo-hint">JPG, PNG or WebP, up to {MAX_MB} MB. A clear, recent photo works best. You can control who sees it in Privacy Preferences.</p>
        <input ref={inputRef} id={id} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} />
        <div className="photo-actions">
          <button type="button" className="photo-btn" onClick={() => inputRef.current?.click()}><Camera size={17} />{preview ? 'Change photo' : 'Upload photo'}</button>
          {preview && <button type="button" className="photo-btn photo-btn-ghost" onClick={() => { setError(''); onChange(null); }}><Trash2 size={17} />Remove</button>}
        </div>
        {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
      </div>
    </div>
  );
}
