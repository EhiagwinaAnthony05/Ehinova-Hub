import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) return <Navigate to="/account" replace />;

  const destination = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/account';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form);
      navigate(destination, { replace: true });
    } catch (authError) {
      setError(authError.message);
    } finally {
      setSubmitting(false); 
    }
  }; 

  return (
    <main className="auth-page route-page">
      <section className="auth-hero-panel">
        <div className="auth-hero-copy">
          <span className="eyebrow light"><i /> Customer access</span>
          <h1>Welcome back to your digital library.</h1>
          <p>Log in to manage purchased templates, licences, downloads and future product updates.</p>
          <div className="auth-proof-row">
            <span><b>01</b> Secure account route</span>
            <span><b>02</b> Checkout return flow</span>
            <span><b>03</b> Download-ready structure</span>
          </div>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">
          <span className="auth-kicker">Ehinova Hub account</span>
          <h2>Log in</h2>
          <p>Use the account you created on this frontend demo.</p>

          {location.state?.from && <div className="auth-notice">Log in to continue to the requested page.</div>}
          {error && <div className="auth-error" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              <span>Email address</span>
              <div className="auth-input-wrap">
                <Mail size={17} />
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
              </div>
            </label>

            <label>
              <span>Password</span>
              <div className="auth-input-wrap">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            <div className="auth-form-meta">
              <label className="auth-checkbox"><input type="checkbox" /> <span>Keep me signed in</span></label>
              <button type="button" className="auth-text-button">Forgot password?</button>
            </div>

            <button className="auth-submit" type="submit" disabled={submitting}>
              {submitting ? 'Logging in…' : 'Log in'} <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">New to Ehinova Hub? <Link to="/register" state={location.state}>Create an account</Link></p>
          <small className="auth-demo-note">Frontend demo only. Real authentication will later move to the Node.js API and database.</small>
        </div>
      </section>
    </main>
  );
}
