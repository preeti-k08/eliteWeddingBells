import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const base = 'w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100';

export function Field({ label, error, hint, required, children, id, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
          {label}{required && <span className="text-brand-600"> *</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}

export function Input({ label, error, hint, required, className, ...props }) {
  const id = useId();
  return (
    <Field label={label} error={error} hint={hint} required={required} id={id} className={className}>
      <input id={id} aria-invalid={Boolean(error)} className={`${base} ${error ? 'border-red-400' : 'border-ink-line'}`} {...props} />
    </Field>
  );
}

export function Textarea({ label, error, hint, required, className, rows = 4, ...props }) {
  const id = useId();
  return (
    <Field label={label} error={error} hint={hint} required={required} id={id} className={className}>
      <textarea id={id} rows={rows} aria-invalid={Boolean(error)} className={`${base} ${error ? 'border-red-400' : 'border-ink-line'}`} {...props} />
    </Field>
  );
}

export function Select({ label, error, hint, required, options = [], placeholder = 'Select', className, ...props }) {
  const id = useId();
  return (
    <Field label={label} error={error} hint={hint} required={required} id={id} className={className}>
      <select id={id} aria-invalid={Boolean(error)} className={`${base} ${error ? 'border-red-400' : 'border-ink-line'}`} {...props}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

/** Selectable cards, used for "who is this profile for" and "looking for". */
export function ChoiceCards({ label, name, options, value, onChange, error, required, columns = 'sm:grid-cols-2' }) {
  return (
    <fieldset>
      {label && <legend className="mb-2 text-sm font-medium text-ink">{label}{required && <span className="text-brand-600"> *</span>}</legend>}
      <div className={`grid gap-3 ${columns}`}>
        {options.map((o) => {
          const active = value === o.value;
          return (
            <label key={o.value} className={`cursor-pointer rounded-sm border p-4 transition ${active ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-ink-line bg-white hover:border-brand-200'}`}>
              <input type="radio" name={name} value={o.value} checked={active} onChange={() => onChange(name, o.value)} className="sr-only" />
              <span className="block text-sm font-medium text-ink">{o.label}</span>
              {o.hint && <span className="mt-0.5 block text-xs text-ink-muted">{o.hint}</span>}
            </label>
          );
        })}
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </fieldset>
  );
}

export function Checkbox({ label, error, ...props }) {
  return (
    <div>
      <label className="flex items-start gap-2.5 text-sm text-ink-soft">
        <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-ink-line accent-brand-600" {...props} />
        <span>{label}</span>
      </label>
      {error && <p role="alert" className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}

export function PasswordInput({ label, error, hint, required, className, ...props }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error} hint={hint} required={required} id={id} className={className}>
      <div className="relative">
        <input id={id} type={show ? 'text' : 'password'} aria-invalid={Boolean(error)} className={`${base} pr-11 ${error ? 'border-red-400' : 'border-ink-line'}`} {...props} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink">
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </Field>
  );
}
