# Hexaware Appointment System - Setup Guide

## Project Overview

A comprehensive appointment booking system built with React 18, Redux Toolkit, and Material-UI. The system allows clients to:
- Register and login securely
- Book appointments with service providers
- View appointments in a calendar interface
- Receive automated reminders
- Manage appointment preferences

## Technology Stack

**Frontend:**
- React 18.3.1
- Redux Toolkit 1.9.7
- Material-UI (MUI) for UI components
- TypeScript for type safety
- Vite for fast development and building
- Node.js v22+ (compatible)

**Development Tools:**
- ESLint for code quality
- Prettier for code formatting
- Jest for unit testing
- React Testing Library for component testing

## Project Structure

```
hexaware-appointment/
├── src/
│   ├── components/              # Reusable React components
│   │   ├── Auth/               # Authentication components
│   │   ├── Appointments/       # Appointment booking components
│   │   ├── Calendar/           # Calendar view components
│   │   ├── Layout/             # Layout components
│   │   ├── Common/             # Shared UI components
│   │   └── Notifications/      # Notification components
│   ├── pages/                  # Page components
│   ├── store/                  # Redux store (✅ Already setup)
│   │   ├── slices/            # Redux slices
│   │   ├── hooks/             # Custom Redux hooks (✅ Already setup)
│   │   └── store.ts           # Redux store (✅ Already setup)
│   ├── services/               # API and business logic services
│   │   ├── api/               # API services
│   │   ├── auth/              # Authentication services
│   │   ├── storage/           # Storage management
│   │   ├── reminder/          # Reminder services
│   │   └── notifications/     # Notification services
│   ├── types/                  # TypeScript types and interfaces
│   ├── utils/                  # Utility functions and helpers
│   │   ├── constants/         # Application constants
│   │   ├── helpers/           # Helper functions
│   │   ├── validation/        # Validation utilities
│   │   └── logging/           # Logging utilities
│   ├── theme/                  # Theme configuration
│   ├── styles/                 # Global styles
│   ├── App.tsx                 # Main App component
│   └── main.tsx                # Application entry point
├── public/                     # Static files
├── mock-data/                  # Mock API data (✅ Included)
│   └── api/                   # Mock API responses
├── tests/                      # Test files
├── docs/                       # Documentation
├── .env.example                # Environment variables template (✅ Included)
├── .eslintrc.json             # ESLint configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
├── package.json               # Dependencies (✅ Updated)
└── README.md                  # This file
```

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages including:
- React 18.3.1 (updated from 19.2.7)
- Redux Toolkit 1.9.7
- React-Redux 8.1.3
- Material-UI components
- Axios for HTTP requests
- Formik + Yup for form validation
- And more...

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000
VITE_APP_ENV=development
VITE_LOG_LEVEL=debug
VITE_ENABLE_MOCK_API=true
VITE_ENABLE_DEVTOOLS=true
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Run tests (when configured)
npm run test

# Format code with Prettier
npm run format
```

## Project Status - What's Complete

### ✅ Completed
- [x] Redux Toolkit setup with React 18 compatibility
- [x] Custom useAppDispatch hook (typed)
- [x] Custom useAppSelector hook (typed)
- [x] Example Redux slice
- [x] Package.json updated with React 18 & Node v22 compatible versions
- [x] Project requirements documentation
- [x] Architecture design documentation
- [x] Implementation tasks roadmap
- [x] Mock API data for providers and appointments
- [x] Environment configuration template

### 🚀 Next Steps (Phase 1 - Weeks 1-2)

1. **Configuration Setup**
   - [ ] Create environment configuration utilities
   - [ ] Set up TypeScript types and interfaces
   - [ ] Create constants and enums
   - [ ] Set up validation utilities

2. **Redux Store Enhancement**
   - [ ] Create auth slice with thunks
   - [ ] Create appointment slice
   - [ ] Create provider slice
   - [ ] Create notification and reminder slices
   - [ ] Create custom hooks for each slice

3. **Authentication System (Phase 2)**
   - [ ] Build authentication service
   - [ ] Create API client with interceptors
   - [ ] Build login component
   - [ ] Build registration component
   - [ ] Implement token management
   - [ ] Create protected routes

4. **Appointment System (Phase 3)**
   - [ ] Build provider search component
   - [ ] Build time slot picker
   - [ ] Build appointment booking form
   - [ ] Build calendar view
   - [ ] Implement CRUD operations

5. **Notifications & Reminders (Phase 4)**
   - [ ] Build reminder service
   - [ ] Build notification system
   - [ ] Build email templates
   - [ ] Implement reminder scheduler

6. **UI Components & Styling (Phase 5)**
   - [ ] Configure Material-UI theme
   - [ ] Build layout components
   - [ ] Build common UI components
   - [ ] Implement responsive design

7. **Testing & Quality (Phase 6)**
   - [ ] Write unit tests
   - [ ] Write integration tests
   - [ ] Code quality checks
   - [ ] Performance optimization

8. **Documentation & Deployment (Phase 8)**
   - [ ] Complete API documentation
   - [ ] Write user guide
   - [ ] Set up CI/CD pipeline
   - [ ] Deploy to production

## Architecture Highlights

### Microservices Architecture
The system is designed with microservices in mind:
- **Auth Service**: User registration and authentication
- **Appointment Service**: Appointment booking and management
- **Provider Service**: Provider information and availability
- **Reminder Service**: Automated reminders and notifications

### Redux State Management
Centralized state management with Redux Toolkit:
- Auth state (user, tokens, authentication status)
- Appointments state (bookings, filters, status)
- Providers state (provider list, availability)
- UI state (modals, notifications, theme)
- Reminders state (preferences, history)

### Security
- JWT token-based authentication
- Secure token storage
- Request/response interceptors
- CORS configuration
- Input validation and sanitization
- Error handling with secure messages

### Performance
- Code splitting by routes
- Lazy component loading
- Redux state optimization
- Caching strategies
- Optimized API calls

## Documentation Files

1. **PROJECT_REQUIREMENTS.md** - Complete project requirements and specifications
2. **ARCHITECTURE.md** - System architecture and design patterns
3. **IMPLEMENTATION_TASKS.md** - Detailed implementation roadmap with 8 phases
4. **README_SETUP.md** - This setup guide

## Mock API Data

Mock API responses are available in `mock-data/api/`:

- **providers.json** - 5 sample service providers with availability
- **appointments.json** - Sample appointment bookings
- **time-slots.json** - Available time slots for booking

These are used for development and testing without a backend server.

## Development Tips

### 1. Redux DevTools
Redux DevTools browser extension is supported. Enable it in development:
```env
VITE_ENABLE_DEVTOOLS=true
```

### 2. Mock API
Mock API is enabled by default. To use real API:
```env
VITE_ENABLE_MOCK_API=false
```

### 3. Logging
Structured logging is available. Change log level:
```env
VITE_LOG_LEVEL=debug  # or info, warn, error
```

### 4. TypeScript
Strict mode is enabled. Use TypeScript for type safety:
```bash
npm run lint  # Check for type errors
```

## Common Issues & Solutions

### Issue: Dependencies not installing
**Solution:** Clear npm cache and reinstall
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5173 already in use
**Solution:** Use a different port
```bash
npm run dev -- --port 3001
```

### Issue: Redux DevTools not showing
**Solution:** Install Redux DevTools browser extension and ensure `VITE_ENABLE_DEVTOOLS=true`

### Issue: Types not recognized
**Solution:** Ensure TypeScript is installed and restart your IDE
```bash
npm install -D typescript
```

## Commit to Git

All setup and documentation files have been committed:
```bash
git log --oneline
# Shows commits for:
# - Redux store setup
# - Project requirements
# - Architecture documentation
# - Implementation tasks
# - Mock API data
```

## Next Action Items

1. **Review Documentation**
   - Read PROJECT_REQUIREMENTS.md for full specifications
   - Review ARCHITECTURE.md for system design
   - Check IMPLEMENTATION_TASKS.md for task breakdown

2. **Verify Setup**
   ```bash
   npm install      # Install all dependencies
   npm run dev      # Start development server
   npm run lint     # Check code quality
   ```

3. **Begin Development (Phase 1)**
   - Start with environment and configuration setup
   - Create TypeScript types and constants
   - Build out Redux slices
   - Create custom hooks

4. **Follow Implementation Roadmap**
   - Complete 8 phases in sequence
   - Each phase builds on previous work
   - Test thoroughly at each phase

## Resources

- [React 18 Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Material-UI Documentation](https://mui.com)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)

## Support

For questions or issues:
1. Check the documentation files
2. Review the implementation tasks for guidance
3. Check mock data for API response examples
4. Refer to ARCHITECTURE.md for design patterns

## License

Private Project - Hexaware Technologies

---

**Last Updated:** July 21, 2026  
**Version:** 1.0.0  
**React Version:** 18.3.1  
**Node Version:** v22+  
**Redux Toolkit Version:** 1.9.7
