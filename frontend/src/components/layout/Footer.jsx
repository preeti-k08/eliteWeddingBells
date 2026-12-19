import { Link } from 'react-router-dom';
import { ArrowRight, Facebook, Instagram } from 'lucide-react';
import Logo from '../ui/Logo';
import ContactLines from '../ui/ContactLines';
import { ROUTES } from '../../constants/routes';
import { BRAND } from '../../constants/brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-inner">
          <div>
            <Logo />
            <p className="footer-tagline">{BRAND.tagline}</p>
            <p className="footer-desc">{BRAND.descriptor}</p>
            <p className="footer-regions">{BRAND.regions.join(' ◆ ')}</p>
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
            <h4>{BRAND.founder.name}</h4>
            <p className="footer-role">{BRAND.founder.title}</p>
            <ContactLines className="contact-lines-footer" />
            <a className="footer-insta" href={BRAND.instagram.url} target="_blank" rel="noreferrer">
              <Instagram size={20} aria-hidden="true" /> {BRAND.instagram.handle}
            </a>
            <br />
            <a className="footer-insta" href={BRAND.facebook.url} target="_blank" rel="noreferrer">
              <Facebook size={20} aria-hidden="true" /> {BRAND.facebook.label}
            </a>
            <br />
            <Link to={ROUTES.about} className="footer-more">About us <ArrowRight size={14} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Elite Wedding Bells™. All rights reserved.</span>
          <span>{BRAND.motto.join(' ◆ ')}</span>
        </div>
      </div>
    </footer>
  );
}
