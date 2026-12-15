import { Link } from 'react-router-dom';

// Mirrors the reference site's button variants (3px radius, small text, no caps).
const variants = {
  primary: 'bg-primary text-white hover:bg-brand-700',
  accent: 'bg-gold text-white hover:bg-accent-600',
  outline: 'border border-ink-line bg-white text-ink hover:bg-secondary',
  ghost: 'text-ink hover:bg-secondary',
  light: 'bg-white text-ink hover:bg-secondary',
  outlineLight: 'border border-white/70 bg-transparent text-white hover:bg-white/10',
};
const sizes = { sm: 'h-8 px-3', md: 'h-9 px-4', lg: 'h-11 px-7' };

export default function Button({ to, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[3px] text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 ${variants[variant]} ${sizes[size]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  return <button type="button" className={cls} {...props}>{children}</button>;
}
