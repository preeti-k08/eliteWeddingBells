import pattern from '../../assets/pattern.svg';
import mandala from '../../assets/mandala.svg';

/** Decorative panel: plum gradient + gold mandala (no photographs). `arch` gives a jharokha-style top. */
export default function AbstractPanel({ icon: Icon, arch = false, className = '' }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-brand-800 ${arch ? 'arch-frame' : ''} ${className}`} aria-hidden="true">
      <img src={pattern} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      <img src={mandala} alt="" className="mandala-spin absolute left-1/2 top-1/2 w-[120%] max-w-none -translate-x-1/2 -translate-y-1/2" />
      {Icon && <Icon size={48} strokeWidth={1} className="relative text-accent-300" />}
    </div>
  );
}
