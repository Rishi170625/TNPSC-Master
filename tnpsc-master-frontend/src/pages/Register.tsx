import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/errors';
import type { RegisterPayload } from '../types/auth';

interface RegisterFormValues extends RegisterPayload {
  confirmPassword: string;
}

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>();

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    setIsSubmitting(true);
    try {
      const { fullName, email, password } = values;
      await registerUser({ fullName, email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, 'Could not create your account.'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout eyebrowLabel="Admit Card · Register">
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>Start your prep</h2>
      <p style={{ color: 'var(--tm-ink-muted)', marginBottom: '1.5rem' }}>
        Free to join. Upgrade any time for mock tests and the AI tutor.
      </p>

      {serverError && <div className="tm-banner-error">{serverError}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mb-3">
          <label htmlFor="fullName" className="tm-field-label">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            className={`tm-input ${errors.fullName ? 'is-invalid' : ''}`}
            placeholder="Your name"
            {...register('fullName', {
              required: 'Full name is required',
              maxLength: { value: 100, message: 'Keep it under 100 characters' },
            })}
          />
          {errors.fullName && <div className="tm-error-text">{errors.fullName.message}</div>}
        </div>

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

        <div className="mb-3">
          <label htmlFor="password" className="tm-field-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className={`tm-input ${errors.password ? 'is-invalid' : ''}`}
            placeholder="At least 8 characters"
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Use at least 8 characters' },
            })}
          />
          {errors.password && <div className="tm-error-text">{errors.password.message}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="confirmPassword" className="tm-field-label">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className={`tm-input ${errors.confirmPassword ? 'is-invalid' : ''}`}
            placeholder="Re-enter your password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === watch('password') || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && <div className="tm-error-text">{errors.confirmPassword.message}</div>}
        </div>

        <button type="submit" className="tm-btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--tm-ink-muted)' }}>
        Already have an account?{' '}
        <Link to="/login" className="tm-link-gold">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
