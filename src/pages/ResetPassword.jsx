import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { isDark, toggleTheme } = useTheme();
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      // Simulate password reset
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (token && password) {
            resolve();
          } else {
            reject(new Error('Invalid reset token'));
          }
        }, 2000);
      });

      setMessage('Password has been reset successfully! Redirecting to login...');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-red-500 to-pink-600'}`}>
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white/10'} backdrop-blur-lg rounded-lg p-8 border ${isDark ? 'border-gray-700' : 'border-white/20'} w-full max-w-md text-center`}>
          <div className="text-6xl mb-4">❌</div>
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-white'} mb-4`}>Invalid Reset Link</h2>
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'} mb-6`}>
            This password reset link is invalid or has expired.
          </p>
          <Link
            to="/forgot-password"
            className={`inline-block px-4 py-2 rounded-lg font-medium transition-colors ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-white text-red-600 hover:bg-white/90'
            }`}
          >
            Request New Reset Link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-green-500 to-teal-600'}`}>
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-full ${isDark ? 'bg-gray-800 text-yellow-400' : 'bg-white/20 text-white'} hover:bg-opacity-80 transition-colors`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>

      <div className={`${isDark ? 'bg-gray-800' : 'bg-white/10'} backdrop-blur-lg rounded-lg p-8 border ${isDark ? 'border-gray-700' : 'border-white/20'} w-full max-w-md`}>
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-white'} mb-2`}>EtherXPPT</h1>
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'}`}>Set your new password</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-white'} mb-2`}>
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white/20 border-white/30 text-white placeholder-white/70'
              }`}
              placeholder="Enter new password"
              required
              minLength={6}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-white'} mb-2`}>
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white/20 border-white/30 text-white placeholder-white/70'
              }`}
              placeholder="Confirm new password"
              required
              minLength={6}
            />
          </div>

          <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-white/60'}`}>
            <p>Password requirements:</p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>At least 6 characters long</li>
              <li>Must match confirmation password</li>
            </ul>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : isDark
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-white text-green-600 hover:bg-white/90'
            }`}
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'}`}>
            Remember your password?{' '}
            <Link to="/login" className={`${isDark ? 'text-green-400' : 'text-white'} font-medium hover:underline`}>
              Sign in
            </Link>
          </p>
        </div>

        <div className="mt-4 text-center">
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-white/60'}`}>
            Demo: Use any password to simulate reset (token: {token?.substring(0, 8)}...)
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;