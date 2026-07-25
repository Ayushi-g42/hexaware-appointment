import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks';

const RootRedirect: React.FC = () => {
  const isAuth = useAppSelector((s) => s.auth.isAuthenticated);
  return isAuth ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
};

export default RootRedirect;
