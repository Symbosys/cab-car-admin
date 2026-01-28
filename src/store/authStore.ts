import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Define the user/admin data structure based on server response
interface UserData {
  id: number;
  email: string;
  role: string;
  name: string;
  password?: string; // Optional, usually shouldn't be stored
}

interface AuthState {
  // State
  token: string | null;
  user: UserData | null;
  isAuthenticated: boolean;

  // Actions
  login: (token: string, userData: UserData) => void;
  logout: () => void;
  updateUser: (userData: Partial<UserData>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Initial state
      token: null,
      user: null,
      isAuthenticated: false,

      // Login action - stores token and user data
      login: (token: string, userData: UserData) => {
        // Remove password from stored data for security
        const { password, ...userWithoutPassword } = userData;
        
        set({
          token,
          user: userWithoutPassword as UserData,
          isAuthenticated: true,
        });
      },

      // Logout action - clears all auth data
      logout: () => {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },

      // Update user data (for profile updates, etc.)
      updateUser: (userData: Partial<UserData>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
    }),
    {
      name: 'auth-storage', // Key in localStorage
      storage: createJSONStorage(() => localStorage), // Use localStorage
    }
  )
);
