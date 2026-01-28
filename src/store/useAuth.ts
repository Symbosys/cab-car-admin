import { useAuthStore } from './authStore';

/**
 * Custom hook to access authentication data
 * Provides easy access to user, token, and auth status
 */
export const useAuth = () => {
  const { user, token, isAuthenticated, login, logout, updateUser } = useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    login,
    logout,
    updateUser,
    // Helper computed values
    isAdmin: user?.role === 'admin',
    isSubAdmin: user?.role === 'sub_admin',
    userName: user?.name || '',
    userEmail: user?.email || '',
  };
};
