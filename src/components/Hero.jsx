import { Link } from 'react-router-dom';
import { ArrowRight, Check, Play } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
          <div className="hero-copy">
               <span className="eyebrow"><i />Built for faster lunches</span>
               <h1>Premium templates.<br /><span>Production ready thinking</span></h1>
               <p>
                Launch polished websites without starting from an empty canvas. Explore conversion-focused
                React templates made for agencies, founders and ambitious developers.
               </p>
         

               <div className="hero-actions">
                   <Link className="button button-primary" to="/templates">
                     Explore templates <ArrowRight size={18} />
                   </Link>
                   <button className="button button-ghost">
                      <span className="play-dot"><Play size={13} fill="currentColor" /></span>
                       See how it works
                   </button>
               </div>
               <div className="hero-points">
                    <span><Check size={16} />Responsive by default</span>
                    <span><Check size={16} />Clean React code</span>
                    <span><Check size={16} />Commercial Liencences</span>
               </div>
          </div> 
      </div>
            <div className="container logo-strip">
               <span>Designed for modern teams</span>
               <div><b>COMING SOON</b><b>COMING SOON</b><b>COMING SOON</b><b>COMING SOON</b><b>COMING SOON</b></div>
            </div>
    </section>
  );
}