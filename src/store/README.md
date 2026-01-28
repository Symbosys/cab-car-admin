# Authentication Store Documentation

## Overview

This directory contains the Zustand-based authentication state management for the admin panel.

## Files

### `authStore.ts`

The main Zustand store that manages authentication state with persistence.

**State:**

- `token`: JWT token from the server
- `user`: User/admin data object
- `isAuthenticated`: Boolean flag for authentication status

**Actions:**

- `login(token, userData)`: Store authentication data
- `logout()`: Clear all authentication data
- `updateUser(userData)`: Update user profile data

**Features:**

- Automatic persistence to localStorage using `persist` middleware
- Password is automatically removed from stored data for security
- Data is stored under the key `auth-storage` in localStorage

### `useAuth.ts`

Custom hook that provides convenient access to auth state and helper computed values.

**Returns:**

- `user`: Current user object
- `token`: JWT token
- `isAuthenticated`: Authentication status
- `login`: Login function
- `logout`: Logout function
- `updateUser`: Update user function
- `isAdmin`: Boolean - true if role is 'admin'
- `isSubAdmin`: Boolean - true if role is 'sub_admin'
- `userName`: User's name
- `userEmail`: User's email

## Usage Examples

### Login Component

```typescript
import { useAuthStore } from "../store/authStore";

const { login } = useAuthStore();

// On successful login
login(responseData.token, responseData.data);
navigate("/");
```

### Protected Route

```typescript
import { useAuthStore } from "../store/authStore";

const { isAuthenticated, token } = useAuthStore();

if (!isAuthenticated || !token) {
  navigate("/login");
}
```

### Using the Custom Hook

```typescript
import { useAuth } from '../store';

const MyComponent = () => {
  const { user, isAdmin, userName, logout } = useAuth();

  return (
    <div>
      <p>Welcome, {userName}!</p>
      {isAdmin && <AdminPanel />}
      <button onClick={logout}>Logout</button>
    </div>
  );
};
```

### API Interceptor

```typescript
import { useAuthStore } from "../store/authStore";

// Get token for API requests
const token = useAuthStore.getState().token;

// Logout on 401 error
useAuthStore.getState().logout();
```

## Server Response Format

The login endpoint should return data in this format:

```json
{
  "success": true,
  "message": "Login successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "id": 1,
    "email": "admin@example.com",
    "role": "sub_admin",
    "name": "Admin User",
    "password": "$2b$10$..."
  }
}
```

## Security Notes

1. **Password Removal**: The password field is automatically removed before storing user data
2. **Token Storage**: Token is stored in localStorage via Zustand persist middleware
3. **Auto Logout**: 401 responses automatically trigger logout and redirect to login page
4. **Protected Routes**: All protected routes check authentication status before rendering

## Migration from AuthContext

If you're migrating from the old AuthContext:

**Before:**

```typescript
const authContext = useContext(AuthContext);
authContext.login({ token, admin });
```

**After:**

```typescript
const { login } = useAuthStore();
login(token, userData);
```
