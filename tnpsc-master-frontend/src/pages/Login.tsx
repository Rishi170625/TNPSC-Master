import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/errors';
import type { LoginPayload } from '../types/auth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>();

  const redirectTo = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/dashboard';

  async function onSubmit(payload: LoginPayload) {
    setServerError(null);
    setIsSubmitting(true);
    try {
      await login(payload);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout eyebrowLabel="Admit Card · Sign In">
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>Welcome back</h2>
      <p style={{ color: 'var(--tm-ink-muted)', marginBottom: '1.5rem' }}>
        Pick up your prep where you left off.
      </p>

      {serverError && <div className="tm-banner-error">{serverError}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="tm-field-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`tm-input ${errors.email ? 'is-invalid' : ''}`}
            placeholder="you@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <div className="tm-error-text">{errors.email.message}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="tm-field-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className={`tm-input ${errors.password ? 'is-invalid' : ''}`}
            placeholder="••••••••"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <div className="tm-error-text">{errors.password.message}</div>}
        </div>

        <button type="submit" className="tm-btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--tm-ink-muted)' }}>
        New to TNPSC Master?{' '}
        <Link to="/register" className="tm-link-gold">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
