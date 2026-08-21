import { Link } from 'react-router-dom';
import { ArrowRight, Blocks, Code2, FileText, Gauge, Layers3, ShieldCheck } from 'lucide-react';
import './ValueSection.css';

const benefits = [
  { icon: Layers3, number: '01', title: 'Designed as a complete system', copy: 'Reusable components, considered page hierarchy and consistent visual rules across every screen.' },
  { icon: Code2, number: '02', title: 'Code you can confidently extend', copy: 'Readable React and CSS structures that make customisation easier for learners and professionals.' },
  { icon: Gauge, number: '03', title: 'Built for real-world performance', copy: 'Responsive layouts, sensible asset handling and interaction patterns prepared for production.' },
  { icon: FileText, number: '04', title: 'Documentation that stays useful', copy: 'Clear setup guidance, component notes, licence information and practical customisation steps.' },
];

export default function ValueSection() {
  return (
    <>
      <section className="value-section">
        <div className="container">
          <div className="section-heading split-heading compact-heading">
            <div>
              <span className="eyebrow"><i /> More than a pretty screen</span>
              <h2>Built to help you<br />ship better work.</h2>
            </div>
            <p>Ehinova templates combine thoughtful design with the technical structure needed for confident delivery.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map(({ icon: Icon, number, title, copy }) => (
              <article className="benefit-card" key={number}>
                <div><Icon size={23} /><span>{number}</span></div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section>
          <div className="container agency-card">
          <div>
            <span className="eyebrow"><i /> Built for client work</span>
            <h2>One reliable library.<br />More projects delivered.</h2>
            <p>Agency licences give studios and freelancers a faster way to build branded client websites without compromising quality.</p>
            <div className="agency-actions">
              <Link className="button button-primary" to="/#support">Explore agency licensing <ArrowRight size={18} /></Link>
              <span>From $149 / template</span>
            </div>
          </div>
          <div className="agency-stack" aria-hidden="true">
            <div className="stack-card card-one"><Blocks /><b>Modular systems</b><span>Build and adapt faster</span></div>
            <div className="stack-card card-two"><Code2 /><b>Commercial use</b><span>Clear licensing terms</span></div>
            <div className="stack-card card-three"><ShieldCheck /><b>Priority support</b><span>Help when you need it</span></div>
          </div>
        </div>
      </section>
    </>
  );
}