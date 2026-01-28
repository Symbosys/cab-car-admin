import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import api from '../lib/api';
import { useAuthStore } from '../store/authStore';

// Updated interface to match server response structure
interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  data: {
    id: number;
    email: string;
    role: string;
    name: string;
    password: string;
  };
}

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Use Zustand auth store
  const { login } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await api.post<LoginResponse>('/admin/login', credentials);
      return response.data;
    },
    onSuccess: (data) => {
      // Store token and user data in Zustand store
      login(data.token, data.data);

      setError('');

      // Redirect to dashboard
      navigate('/');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Invalid email or password';
      setError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    loginMutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-rose-100 to-rose-300">
      <div className="w-full max-w-sm bg-white shadow-xl shadow-rose-400/30 rounded-2xl p-6 sm:p-8 m-4">
        <h2 className="text-3xl font-bold text-center text-rose-500 mb-6">
          Admin Login
        </h2>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className={`w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 rounded-lg shadow-xl shadow-rose-400/30 transition duration-300 ${loginMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''
              }`}
          >
            {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Forgot your password?{' '}
          <button
            className="text-rose-500 font-medium hover:underline focus:outline-none"
            onClick={() => navigate('/reset-password')}
          >
            Reset it
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;