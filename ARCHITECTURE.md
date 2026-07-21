# Hexaware Appointment System - Architecture Design

## System Architecture Overview

### Layered Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Presentation Layer                    │
│  (React Components, Pages, UI, Redux State Management)  │
└───────────────────────┬─────────────────────────────────┘
                        │
┌───────────────────────▼─────────────────────────────────┐
│                  Business Logic Layer                    │
│    (Services, Validators, Transformers, Utilities)      │
└───────────────────────┬─────────────────────────────────┘
                        │
┌───────────────────────▼─────────────────────────────────┐
│                   Integration Layer                      │
│      (API Services, Local Storage, Caching)             │
└───────────────────────┬─────────────────────────────────┘
                        │
┌───────────────────────▼─────────────────────────────────┐
│                    API Gateway                           │
│              (Request Routing, Auth)                     │
└───────────────────────┬─────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
   ┌────▼──────┐   ┌───▼────┐   ┌─────▼─────┐
   │  Auth     │   │Appt    │   │  Reminder │
   │  Service  │   │ Service│   │  Service  │
   └───────────┘   └────────┘   └───────────┘
```

## Frontend Architecture

### Component Structure
```
App.tsx
├── Layout
│   ├── Header (Navigation)
│   ├── Sidebar (Menu)
│   └── Footer
├── Routes
│   ├── /auth
│   │   ├── Register
│   │   ├── Login
│   │   └── ForgotPassword
│   ├── /dashboard
│   │   ├── Home
│   │   └── Profile
│   ├── /appointments
│   │   ├── List
│   │   ├── Book
│   │   ├── Details
│   │   └── Edit
│   ├── /calendar
│   │   └── CalendarView
│   └── /settings
│       └── Preferences
└── ErrorBoundary
```

## Redux Store Structure

```
store/
├── slices/
│   ├── authSlice.ts          # Auth state & actions
│   ├── appointmentSlice.ts   # Appointments state
│   ├── providerSlice.ts      # Providers state
│   ├── reminderSlice.ts      # Reminders state
│   ├── uiSlice.ts            # UI state (modals, loading)
│   └── notificationSlice.ts  # Notifications state
├── hooks/
│   ├── useAppDispatch.ts
│   ├── useAppSelector.ts
│   └── useAuth.ts
└── store.ts
```

## State Shape

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    refreshToken: string | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
  },
  appointments: {
    items: Appointment[],
    selectedId: string | null,
    filters: AppointmentFilter,
    loading: boolean,
    error: string | null
  },
  providers: {
    items: Provider[],
    selectedId: string | null,
    loading: boolean,
    error: string | null
  },
  reminders: {
    preferences: ReminderPreferences,
    history: ReminderHistory[],
    loading: boolean
  },
  ui: {
    modals: { [key: string]: boolean },
    notifications: Notification[],
    theme: 'light' | 'dark'
  }
}
```

## Microservices Architecture

### Service Communication
```
┌──────────────────┐
│ Auth Service     │
│ - JWT Generation │
│ - User Mgmt      │
└────────┬─────────┘
         │
         ├─────────────────┐
         │                 │
┌────────▼────────┐   ┌────▼──────────┐
│ Appointment     │   │ Provider      │
│ Service         │   │ Service       │
│ - Booking       │   │ - Mgmt        │
│ - Mgmt          │   │ - Availability│
└─────────────────┘   └───────────────┘
         │                 │
         └────────┬────────┘
                  │
        ┌─────────▼────────┐
        │ Reminder Service │
        │ - Scheduling     │
        │ - Notifications  │
        └──────────────────┘
```

## Data Flow

### Appointment Booking Flow
```
1. User selects provider and time slot
   ↓
2. Frontend validates input
   ↓
3. Redux action dispatched (appointmentSlice.createAppointment)
   ↓
4. API Service sends POST /api/appointments
   ↓
5. Auth Service validates token
   ↓
6. Appointment Service validates booking
   ↓
7. Database saves appointment
   ↓
8. Reminder Service schedules reminders
   ↓
9. Response returned to frontend
   ↓
10. Redux state updated
    ↓
11. UI reflects changes
    ↓
12. Success notification shown
```

## Error Handling Strategy

```
┌─ Network Errors
│  ├─ Timeout
│  ├─ Connection Failed
│  └─ No Internet
│
├─ Authentication Errors
│  ├─ Invalid Credentials
│  ├─ Token Expired
│  ├─ Token Invalid
│  └─ Unauthorized
│
├─ Validation Errors
│  ├─ Invalid Input
│  ├─ Missing Required Fields
│  └─ Invalid Format
│
├─ Business Logic Errors
│  ├─ Appointment Conflict
│  ├─ Provider Unavailable
│  └─ Booking Not Found
│
└─ Server Errors
   ├─ 500 Internal Server Error
   ├─ 503 Service Unavailable
   └─ 429 Rate Limit Exceeded
```

## Security Architecture

### Authentication & Authorization
```
Request
   ↓
┌──────────────────────────┐
│ CORS Validation          │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ Rate Limiting            │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ JWT Token Verification   │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ Authorization Check      │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ Input Validation         │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ Process Request          │
└──────────┬───────────────┘
           ↓
         Response
```

## Logging Architecture

### Structured Logging Levels
```
DEBUG   - Detailed diagnostic information
INFO    - General informational messages
WARN    - Warning messages for potential issues
ERROR   - Error messages for failures
FATAL   - Critical errors requiring immediate attention
```

## Performance Optimization

### Frontend Optimization
- Code splitting by routes
- Lazy loading of components
- Image optimization
- Bundle size reduction
- Memoization of components
- Virtual scrolling for lists

### Backend Optimization
- Database indexing
- Query optimization
- Connection pooling
- Response compression
- API response caching
