import { AppNavbar } from '../components/AppNavbar';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--tm-paper)' }}>
      <AppNavbar />
      <div className="container py-5">
        <h1 className="tm-display" style={{ fontSize: '2rem' }}>
          Welcome, {user?.fullName?.split(' ')[0]}
        </h1>
        <p style={{ color: 'var(--tm-ink-muted)', maxWidth: '60ch' }}>
          This is a placeholder dashboard. Study streak, daily targets, mock-test results, and
          course progress land here in the next phase, once the Courses and Mock Test modules are
          built on the backend.
        </p>

        <div
          className="mt-4 p-4"
          style={{
            background: '#fff',
            border: '1px solid var(--tm-border)',
            borderRadius: '10px',
            maxWidth: '480px',
          }}
        >
          <div className="tm-field-label mb-2">Signed in as</div>
          <div style={{ fontSize: '0.95rem' }}>{user?.email}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--tm-ink-muted)', marginTop: '0.25rem' }}>
            Role: {user?.role}
          </div>
        </div>
      </div>
    </div>
  );
}
