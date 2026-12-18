import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import BrandMark from './BrandMark';

export default function Logo({ compact = false, sprinkle = '' }) {
  return (
    <Link to={ROUTES.home} className={`brand-logo${compact ? ' brand-logo-compact' : ''}`} aria-label="Elite Wedding Bells home">
      <BrandMark size={compact ? 46 : 62} sprinkle={sprinkle} />
      <span className="brand-text"><span>Elite</span><span>Wedding Bells<sup>™</sup></span></span>
    </Link>
  );
}
