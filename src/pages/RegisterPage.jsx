import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import './RegisterPage.css';


export default function RegisterPage(){
    const navigate = useNavigate();
    const location = useLocation();
    const { register, isAuthenticated } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({name: '', email: '', password: '', confirmPassword: ''});
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if(isAuthenticated) return <Navigate to="/account" replace/>;


    const destination = location.state?.from
        ? `${location.state.from.pathname}${location.state.from.search || ''}`
        : '/account';

        const handleSubmit = async (event) => {
            event.preventDefault();
            setError('')

            if(form.password !== form.confirmPassword){
                setError('Passwords do not match');
                return;
            }

            setSubmitting(true);
            try{
                await register(form);
                navigate(destination, {replace: true});
            } catch (authError){
                setError(authError.message);
            } finally{
                setSubmitting(false);
            }
        };



    return(
        <main className="auth-page auth-page-register route-page">
            <section className="auth-hero-panel">
        <div className="auth-hero-copy">
          <span className="eyebrow light"><i /> Join Ehinova Hub</span>
          <h1>Build your template library from one account.</h1>
          <p>Create an account for checkout access, purchase history, licences and secure downloads when the backend is connected.</p>
          <div className="auth-proof-row">
            <span><b>01</b> Purchase history</span>
            <span><b>02</b> Licence records</span>
            <span><b>03</b> Product updates</span>
          </div>
        </div>
      </section> 
      <section className="auth-form-panel">
        <div className="auth-card">
          <span className="auth-kicker">Start your account</span>
          <h2>Sign up</h2>
          <p>Create your customer profile in a few details.</p>

          {error && <div className="auth-error" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
                <span>Full name</span>
                <div className="auth-input-wrap">
                    <UserRound size={17}/>
                    <input
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm({...form, name: event.target.value})}
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                    />
                </div>
            </label>

            <label>
                <span>Email address</span>
                <div className="auth-input-wrap">
                    <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({...form, email: event.target.value})}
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
                    onChange={(event) => setForm({...form, password: event.target.value})}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    required 
                    />
                </div>
             </label>

            <label>
                <span>Confirm password</span>
                 <div className="auth-input-wrap">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  minLength="8"
                  required
                />
              </div>
            </label>

               <label className="auth-checkbox auth-terms"><input type="checkbox" required /> <span>I agree to the future licence terms and privacy policy.</span></label>

            <button className="auth-submit" type="submit" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Create account'} <ArrowRight size={18} />
            </button>
          </form>
          <p className="auth-switch">Already registered? <Link to="/login" state={location.state}>Log in</Link></p>
          <small className="auth-demo-note">This prototype stores demo account data in your browser. Production credentials must be handled by the backend.</small>
        </div>
      </section>
        </main>
    );
} 
