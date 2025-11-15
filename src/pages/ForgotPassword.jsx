import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { isDark, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    // Simulate password reset request
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email && email.includes('@')) {
            resolve();
          } else {
            reject(new Error('Please enter a valid email address'));
          }
        }, 2000);
      });

      setMessage('Password reset instructions have been sent to your email address.');
      setEmail('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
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
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'}`}>Reset your password</p>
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
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white/20 border-white/30 text-white placeholder-white/70'
              }`}
              placeholder="Enter your email address"
              required
            />
            <p className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-white/60'}`}>
              We'll send you instructions to reset your password
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : isDark
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                : 'bg-white text-indigo-600 hover:bg-white/90'
            }`}
          >
            {loading ? 'Sending...' : 'Send Reset Instructions'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'}`}>
            Remember your password?{' '}
            <Link to="/login" className={`${isDark ? 'text-indigo-400' : 'text-white'} font-medium hover:underline`}>
              Sign in
            </Link>
          </p>
          
          <p className={`${isDark ? 'text-gray-300' : 'text-white/80'}`}>
            Don't have an account?{' '}
            <Link to="/signup" className={`${isDark ? 'text-indigo-400' : 'text-white'} font-medium hover:underline`}>
              Sign up
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-white/60'} space-y-1`}>
            <p>Demo: Enter any valid email to simulate password reset</p>
            <p>In production, this would send a real email with reset link</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;