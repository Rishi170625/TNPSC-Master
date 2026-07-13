import type { ReactNode } from 'react';

interface AuthLayoutProps {
  eyebrowLabel: string;
  children: ReactNode;
}

export function AuthLayout({ eyebrowLabel, children }: AuthLayoutProps) {
  return (
    <div className="tm-auth-shell">
      <aside className="tm-auth-side">
        <div>
          <div className="tm-brand mb-5" style={{ fontFamily: 'var(--tm-font-display)', fontSize: '1.5rem' }}>
            TNPSC Master
          </div>
          <h1 className="tm-display" style={{ color: '#fff', fontSize: '2.4rem', lineHeight: 1.15 }}>
            Every rank list
            <br />
            starts with day one.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: '34ch', marginTop: '1rem' }}>
            Structured lessons, timed mock tests, and an AI tutor built around the TNPSC syllabus —
            Group I to VAO.
          </p>
        </div>

        <div className="tm-stat-row">
          <div>
            <div className="tm-stat-number">11</div>
            <div className="tm-stat-label">core subjects covered</div>
          </div>
          <div>
            <div className="tm-stat-number">24/7</div>
            <div className="tm-stat-label">AI doubt-solving</div>
          </div>
          <div>
            <div className="tm-stat-number">100k+</div>
            <div className="tm-stat-label">aspirants, one platform</div>
          </div>
        </div>
      </aside>

      <div className="tm-auth-form-col">
        <div className="tm-hall-ticket">
          <div className="tm-hall-ticket-eyebrow">
            <span>{eyebrowLabel}</span>
            <span className="tm-seal">TNPSC MASTER</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
