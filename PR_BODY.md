# Add auth pages (Login & Register)

This PR adds a simple authentication UI and Redux Toolkit integration for login and registration. It assumes you have an API at REACT_APP_API_URL with the following endpoints:

- POST /auth/register -> { user, token }
- POST /auth/login -> { user, token }

Files added:
- src/api/axios.ts — axios instance + token helper
- src/store/index.ts — Redux store configuration
- src/features/auth/authSlice.ts — auth slice with async thunks
- src/features/auth/Login.tsx — Login page
- src/features/auth/Register.tsx — Register page
- src/features/auth/auth.css — styles for the auth pages
- src/hooks.ts — typed Redux hooks

How to use:
- Install dependencies: axios react-hook-form yup @hookform/resolvers @reduxjs/toolkit react-redux
- Wrap your app with the Redux Provider and the store exported from src/store
- Add routes for /login and /register and import the components
- Set REACT_APP_API_URL in your .env if your backend is not at http://localhost:4000/api

Notes:
- Token is stored in localStorage and added to axios default headers.
- Server error messages are displayed from the Redux slice.
