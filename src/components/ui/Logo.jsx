import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

/** Wordmark copied from the reference site. */
export default function Logo() {
  return (
    <Link to={ROUTES.home} className="wordmark" aria-label="eliteWeddingbells home">
      <em>elite</em>Weddingbells
    </Link>
  );
}
