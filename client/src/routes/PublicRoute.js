import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Loader } from '../components/common/Loader.js';

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullPage size="50px" />;
  }

  if (user) {
    // If user is authenticated but not onboarded, force onboarding
    if (!user.onboarded) {
      return <Navigate to="/onboarding" replace />;
    }
    // Otherwise, redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
