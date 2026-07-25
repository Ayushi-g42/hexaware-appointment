import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { logout } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Welcome {user?.name || user?.email || 'user'} — this is a protected area.</p>
      <button onClick={handleLogout} style={{ padding: '8px 12px', borderRadius: 8 }}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
