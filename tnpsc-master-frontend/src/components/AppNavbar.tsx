import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_LABELS: Record<string, string> = {
  ROLE_STUDENT: 'Student',
  ROLE_FACULTY: 'Faculty',
  ROLE_ADMIN: 'Admin',
};

export function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <nav className="tm-app-navbar navbar navbar-dark px-3 px-md-4 py-3">
      <div className="d-flex justify-content-between align-items-center w-100">
        <span className="tm-brand">TNPSC Master</span>

        {user && (
          <div className="d-flex align-items-center gap-3">
            <span className="tm-badge-role">{ROLE_LABELS[user.role] ?? user.role}</span>
            <span style={{ color: '#fff', fontSize: '0.9rem' }}>{user.fullName}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-sm"
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', color: '#fff' }}
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
