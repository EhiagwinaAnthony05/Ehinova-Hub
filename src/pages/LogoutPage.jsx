import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LogoutPage.css';

export default function LogoutPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    logout();
    navigate('/', { replace: true });
  }, [logout, navigate]);

  return (
    <main className="logout-page route-page route-page-dark">
      <div className="logout-status">
        <span className="eyebrow light"><i /> Ehinova Hub</span>
        <h1>Signing you out…</h1>
      </div>
    </main>
  );

}