/* Register component using react-hook-form + Yup and react-router navigation */
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { registerUser } from './authSlice';
import './auth.css';
import { Link, useNavigate } from 'react-router-dom';

type FormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object().shape({
  name: yup.string().required('Full name is required').min(2, 'Name is too short'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm your password'),
});

const Register: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, error, isAuthenticated } = useAppSelector((s) => s.auth);
  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = (data: FormValues) => {
    dispatch(registerUser({ name: data.name, email: data.email, password: data.password }));
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="muted">Start managing your appointments.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label>
            Full name
            <input type="text" {...register('name')} placeholder="Jane Doe" />
            {formState.errors.name && <span className="error">{formState.errors.name.message}</span>}
          </label>

          <label>
            Email
            <input type="email" {...register('email')} placeholder="you@example.com" />
            {formState.errors.email && <span className="error">{formState.errors.email.message}</span>}
          </label>

          <label>
            Password
            <input type="password" {...register('password')} placeholder="Create a password" />
            {formState.errors.password && <span className="error">{formState.errors.password.message}</span>}
          </label>

          <label>
            Confirm password
            <input type="password" {...register('confirmPassword')} placeholder="Re-enter password" />
            {formState.errors.confirmPassword && <span className="error">{formState.errors.confirmPassword.message}</span>}
          </label>

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>

          {error && <div className="server-error">{String(error)}</div>}
        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
