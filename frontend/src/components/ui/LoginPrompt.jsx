import { Lock } from 'lucide-react';
import Button from './Button';
import { ROUTES } from '../../constants/routes';

/** "Login required" block for protected content. `compact` is the inline variant. */
export default function LoginPrompt({ title = 'Log in to view this', text, compact = false }) {
  return (
    <div className={`flex flex-col items-start gap-4 bg-secondary/70 ${compact ? 'p-4 sm:flex-row sm:items-center sm:justify-between' : 'p-8 text-center sm:items-center'}`}>
      <div className={compact ? 'flex items-center gap-3' : ''}>
        <Lock size={compact ? 18 : 26} strokeWidth={1.4} className={`text-primary ${compact ? '' : 'mx-auto mb-3'}`} />
        <div><p className={compact ? 'text-xs text-ink-soft' : 'text-2xl font-serif'}>{compact ? title : title}</p>{text && <p className="mt-1 text-xs text-ink-soft">{text}</p>}</div>
      </div>
      <div className="flex gap-2"><Button to={ROUTES.login} size="sm">Log in</Button><Button to={ROUTES.register} variant="outline" size="sm">Register</Button></div>
    </div>
  );
}
