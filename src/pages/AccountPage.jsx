import { Link } from 'react-router-dom';
import { ArrowRight, Download, Heart, LogOut, PackageCheck, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext'
import './AccountPage.css';


export default function AccountPage() {
    const { user } = useAuth();
    const firstName = user.name.split(' ')[0];

    return (
         <main className="account-page route-page">
      <section className="account-intro">
        <div className="container account-heading-row">
          <div>
            <span className="eyebrow light"><i /> Customer dashboard</span>
            <h1>Welcome back, {firstName}.</h1>
            <p>Your future purchases, licences and secure downloads will live here.</p>
          </div>
          <Link className="account-logout-link" to="/logout"><LogOut size={17} /> Log out</Link>
        </div>
      </section>

      <section className="account-content-section">
        <div className="container account-layout">
          <aside className="account-profile-card">
            <div className="account-avatar"><UserRound size={27} /></div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span>Customer account</span>
            <div className="account-profile-meta"><small>Member since</small><strong>{new Date(user.createdAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</strong></div>
          </aside>

          <div className="account-main-column">
            <div className="account-stat-grid">
              <article><PackageCheck size={21} /><span>Purchases</span><strong>0</strong><small>Completed orders</small></article>
              <article><Download size={21} /><span>Downloads</span><strong>0</strong><small>Available files</small></article>
              <article><Heart size={21} /><span>Wishlist</span><strong>1</strong><small>Saved template</small></article>
            </div>

            <div className="account-empty-library">
              <div className="account-empty-icon"><PackageCheck size={28} /></div>
              <span>Your template library</span>
              <h2>No purchases yet.</h2>
              <p>Once payment and backend order creation are connected, purchased templates will appear here with licence and download information.</p>
              <Link className="button button-primary" to="/#templates">Explore templates <ArrowRight size={17} /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    );
}