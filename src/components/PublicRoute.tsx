import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

/**
 * PublicRoute component - Protects public routes (like login)
 * If user is already authenticated, redirect to dashboard
 */
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, token } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        // If user is already logged in, redirect to dashboard
        if (isAuthenticated && token) {
            navigate('/');
        }
    }, [isAuthenticated, token, navigate]);

    // Only render children if user is NOT authenticated
    return !isAuthenticated && !token ? <>{children}</> : null;
};

export default PublicRoute;
