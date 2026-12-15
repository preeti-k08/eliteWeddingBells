import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import Logo from '../ui/Logo';
import { ROUTES } from '../../constants/routes';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-inner">
          <div>
            <Logo />
            <p>A thoughtful place to meet your life partner.<br />Built around the person you are, and the future you imagine.</p>
            <Heart className="mt-5 text-primary" size={18} />
          </div>
          <div>
            <h4>Your journey</h4>
            <div className="footer-links">
              <Link to={ROUTES.browse}>Find a match</Link>
              <Link to={ROUTES.register}>Create an account</Link>
              <Link to={ROUTES.dashboard}>My account</Link>
              <Link to={ROUTES.plans}>Membership plans</Link>
            </div>
          </div>
          <div>
            <h4>Help &amp; legal</h4>
            <div className="footer-links">
              <Link to={ROUTES.faq}>FAQ</Link>
              <Link to={ROUTES.contact}>Contact us</Link>
              <Link to={ROUTES.privacy}>Privacy policy</Link>
              <Link to={ROUTES.terms}>Terms &amp; conditions</Link>
            </div>
          </div>
          <div>
            <h4>Love, with intention</h4>
            <p>For adults seeking marriage and a lasting partnership. You choose when to publish your profile.</p>
            <Link to={ROUTES.about} className="mt-3 inline-flex gap-2 text-xs text-primary">Our story <ArrowRight size={13} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} eliteWeddingbells.</span>
        </div>
      </div>
    </footer>
  );
}
