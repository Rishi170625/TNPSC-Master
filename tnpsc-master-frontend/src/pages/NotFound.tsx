import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--tm-paper)',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <h1 className="tm-display" style={{ fontSize: '3rem' }}>
        404
      </h1>
      <p style={{ color: 'var(--tm-ink-muted)', marginBottom: '1.5rem' }}>
        This page isn't in the syllabus.
      </p>
      <Link to="/dashboard" className="tm-link-gold">
        Back to dashboard
      </Link>
    </div>
  );
}
