# Authentication Implementation

This document describes the authentication system implemented in the hackathon frontend application.

## Overview

A comprehensive authentication system has been implemented with the following features:

- User login and registration
- JWT token management
- Protected routes
- Persistent authentication state
- Automatic token refresh
- Logout functionality

## Architecture

### 1. Authentication Types (`lib/types/auth.ts`)

Defines TypeScript interfaces for:
- `LoginRequest` - Login form data
- `RegisterRequest` - Registration form data  
- `AuthResponse` - API response with token and user data
- `AuthUser` - User information
- `AuthState` - Client-side authentication state

### 2. Authentication API (`lib/auth.ts`)

Contains:
- **Token Storage**: Utilities for managing tokens in localStorage
- **API Functions**: 
  - `authApi.login()` - User login
  - `authApi.register()` - User registration
  - `authApi.logout()` - User logout
  - `authApi.getMe()` - Get current user info
  - `authApi.refreshToken()` - Refresh access token
- **Helper Functions**:
  - `authHelpers.isAuthenticated()` - Check auth status
  - `authHelpers.getCurrentUser()` - Get current user
  - `authHelpers.requireAuth()` - Enforce authentication

### 3. API Integration (`lib/api.ts`)

Updated axios instance with:
- Automatic token injection in request headers
- Token retrieval from localStorage
- Proper error handling

### 4. Authentication Context (`context/AuthContext.tsx`)

React context providing:
- Global authentication state
- Login/logout functions
- User management
- Loading states
- Auto-initialization on app start

### 5. UI Components

#### `components/auth/LoginForm.tsx`
- Email/password form with validation
- Password visibility toggle
- Error handling with toast notifications
- Redirect after successful login

#### `components/auth/RegisterForm.tsx`
- User registration form
- Password confirmation validation
- Backend error handling
- Automatic redirect to login

#### `components/auth/AuthButton.tsx`
- Conditional rendering based on auth state
- User greeting when logged in
- Login/logout buttons
- Confirmation dialog for logout

#### `components/auth/ProtectedRoute.tsx`
- HOC and component for route protection
- Automatic redirect to login for unauthenticated users
- Loading states during auth check
- Flexible redirect configuration

### 6. Pages

#### `app/(routes)/auth/login/page.tsx`
- Login page with centered form
- Responsive design
- Metadata configuration

#### `app/(routes)/auth/register/page.tsx`
- Registration page
- Consistent styling with login

#### `app/(routes)/auth/logout/action.ts`
- Server actions for logout
- Cookie cleanup (for future HttpOnly cookie support)

### 7. Protected Routes

All product-related pages are now protected:
- `/products` - Main products list
- `/products/new` - Create new product
- `/products/[id]` - Edit product

## API Endpoints Expected

The authentication system expects these backend endpoints:

```
POST /auth/login
Body: { email: string, password: string }
Response: { token: string, refreshToken: string, user: AuthUser }

POST /auth/register  
Body: { name: string, email: string, password: string }
Response: { message: string }

POST /auth/logout
Headers: Authorization: Bearer <token>
Response: { message: string }

GET /auth/me
Headers: Authorization: Bearer <token>
Response: { data: AuthUser }

POST /auth/refresh
Body: { refreshToken: string }
Response: { token: string, refreshToken: string }
```

## Security Features

1. **Token Storage**: Tokens stored in localStorage (can be migrated to HttpOnly cookies)
2. **Automatic Logout**: Clears tokens on API errors
3. **Route Protection**: Unauthenticated users redirected to login
4. **Token Refresh**: Automatic token renewal support
5. **Error Handling**: Graceful handling of auth failures

## Usage Examples

### Protecting a Route
```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

function MyPage() {
  return (
    <ProtectedRoute>
      <div>Protected content</div>
    </ProtectedRoute>
  );
}
```

### Using Authentication Context
```tsx
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  // Use auth state and functions
}
```

### Manual Auth Check
```tsx
import { authHelpers } from '@/lib/auth';

// Check if user is authenticated
if (authHelpers.isAuthenticated()) {
  // User is logged in
}

// Get current user
const user = authHelpers.getCurrentUser();
```

## Configuration

Update `.env.local` with your backend API URL:
```bash
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com/api
```

## Testing

1. Start the development server: `npm run dev`
2. Navigate to `http://localhost:3000`
3. Try accessing `/products` (should redirect to login)
4. Use the registration and login forms
5. Test the logout functionality
6. Verify route protection works

## Future Enhancements

1. **HttpOnly Cookies**: For improved security
2. **Role-based Access**: Different permission levels
3. **Password Reset**: Forgot password functionality  
4. **Social Login**: OAuth integration
5. **Remember Me**: Persistent login option
6. **Session Management**: Multiple device support
