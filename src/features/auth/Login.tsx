/* Login component using react-hook-form + Yup */
import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppDispatch } from '../../hooks';
import { loginUser } from './authSlice';
import './auth.css';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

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
  const { loading, error } = useSelector((s: RootState) => s.auth);
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    dispatch(loginUser(data));
  };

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

          {error && <div className="server-error">{error}</div>}
        </form>

        <div className="auth-footer">
          <span>Don't have an account?</span>
          <a href="/register">Create account</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
