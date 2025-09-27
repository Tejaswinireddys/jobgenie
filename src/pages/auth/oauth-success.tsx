import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/hooks/useAuth';
import Layout from '@/components/layout/Layout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { motion } from 'framer-motion';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import Cookies from 'js-cookie';

export default function OAuthSuccessPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const processOAuthCallback = async () => {
      try {
        const { token, user: userString, error } = router.query;

        // Check for error in URL params
        if (error) {
          setError(error as string);
          setStatus('error');
          return;
        }

        // Check for required parameters
        if (!token || !userString) {
          setError('Missing authentication data');
          setStatus('error');
          return;
        }

        // Parse user data
        let userData;
        try {
          userData = JSON.parse(userString as string);
        } catch (parseError) {
          setError('Invalid user data received');
          setStatus('error');
          return;
        }

        // Store authentication data
        Cookies.set('auth_token', token as string, {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        Cookies.set('user', JSON.stringify(userData), {
          expires: 7,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict'
        });

        // Update auth context
        if (setUser) {
          setUser(userData);
        }

        setStatus('success');

        // Redirect to dashboard after a short delay
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);

      } catch (error) {
        console.error('OAuth callback processing error:', error);
        setError('Failed to process authentication');
        setStatus('error');
      }
    };

    if (router.isReady) {
      processOAuthCallback();
    }
  }, [router.isReady, router.query, setUser]);

  const handleRetry = () => {
    router.push('/auth/login');
  };

  if (status === 'processing') {
    return (
      <Layout title="Signing you in..." description="Processing OAuth authentication">
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-purple-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <LoadingSpinner size="lg" />
            <h1 className="text-2xl font-bold text-gray-900 mt-6 mb-2">Signing you in...</h1>
            <p className="text-gray-600">Please wait while we complete your authentication.</p>
          </motion.div>
        </div>
      </Layout>
    );
  }

  if (status === 'success') {
    return (
      <Layout title="Welcome!" description="Successfully signed in">
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-purple-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-md mx-auto p-8"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to JobGenie!</h1>
            <p className="text-gray-600 mb-6">
              You have been successfully signed in. Redirecting to your dashboard...
            </p>
            <div className="flex items-center justify-center space-x-2">
              <LoadingSpinner size="sm" />
              <span className="text-sm text-gray-500">Redirecting...</span>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  if (status === 'error') {
    return (
      <Layout title="Sign In Error" description="OAuth authentication error">
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-purple-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-md mx-auto p-8"
          >
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign In Failed</h1>
            <p className="text-gray-600 mb-6">
              {error || 'An error occurred during authentication. Please try again.'}
            </p>
            <button
              onClick={handleRetry}
              className="btn-primary px-6 py-3"
            >
              Try Again
            </button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return null;
}