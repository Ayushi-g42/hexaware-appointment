import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import api from './api/axios';
import { setUser } from './features/auth/authSlice';

console.log("itttt", document.getElementById('root'));

const rootEl = document.getElementById('root');
console.log('rootEl:', rootEl);
if (!rootEl) throw new Error("Root element not found");

// If there's a token, try to fetch the current user and set it in the store.
const token:any = localStorage.getItem('token');
if (token) {
  api
    .get('/auth/me')
    .then((res) => {
      // expecting { user }
      const user:any = res.data.user || null;
      if (user) {
        store.dispatch(setUser({ user, token }));
      }
    })
    .catch(() => {
      // invalid or expired token — clear it
      localStorage.removeItem('token');
    });
}

createRoot(rootEl).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
