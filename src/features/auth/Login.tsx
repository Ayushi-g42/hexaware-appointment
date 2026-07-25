/* Login component using react-hook-form + Yup and react-router navigation */
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { loginUser } from './authSlice';
import './auth.css';
import { Link, useNavigate } from 'react-router-dom';

type FormValues = {
  email: string;
  password: string;
};

const schema = yup.object().shape({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, error, isAuthenticated } = useAppSelector((s) => s.auth);
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = (data: FormValues) => {
    dispatch(loginUser(data));
  };

  // when authentication state changes to true, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="muted">Log in to your account</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label>
            Email
            <input type="email" {...register('email')} placeholder="you@example.com" />
            {formState.errors.email && <span className="error">{formState.errors.email.message}</span>}
          </label>

          <label>
            Password
            <input type="password" {...register('password')} placeholder="••••••••" />
            {formState.errors.password && <span className="error">{formState.errors.password.message}</span>}
          </label>

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          {error && <div className="server-error">{String(error)}</div>}
        </form>

        <div className="auth-footer">
          <span>Don't have an account?</span>
          <Link to="/register">Create account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
