import { Link } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, Camera, MessageCircle } from 'lucide-react';
import Brand from './Brand';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container newsletter">
          <div>
          <span className="eyebrow light"><i /> Stay ahead of the next release</span>
          <h2>New templates.<br />Useful build notes.</h2>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <label>
            <span>Email address</span>
            <input type="email" placeholder="you@company.com" />
            <button aria-label="Join newsletter"><ArrowRight size={19} /></button>
          </label>
          <small>Occasional product updates. No inbox clutter.</small>
        </form>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Premium digital foundations for developers, agencies and ambitious businesses.</p>
          <div className="socials"><a href="#instagram" aria-label="Instagram"><Camera size={18} /></a><a href="#linkedin" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a><a href="#twitter" aria-label="Twitter"><MessageCircle size={18} /></a></div>
        </div>
        <div><h3>Marketplace</h3><Link to="/#templates">All templates</Link><Link to="/#templates">New releases</Link><Link to="/#templates">Best sellers</Link><Link to="/#licensing">Agency licences</Link></div>
        <div><h3>Resources</h3><Link to="/#support">Documentation</Link><Link to="/#support">Support centre</Link><Link to="/#support">Changelog</Link><Link to="/#support">Build journal</Link></div>
        <div><h3>Company</h3><Link to="/#why-us">About Ehinova</Link><Link to="/login">Customer login</Link><Link to="/register">Create account</Link><Link to="/#support">Terms</Link></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Ehinova Digital Limited.</span><span>Designed and engineered in Lagos.</span></div>
    </footer>
  );
}