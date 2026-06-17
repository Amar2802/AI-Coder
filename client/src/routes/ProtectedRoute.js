import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { Loader } from '../components/common/Loader.js';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullPage size="50px" />;
  }

  if (!user) {
    // Redirect to login but save original location they tried to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Force onboarding completion if they logged in but haven't entered profile details
  if (!user.onboarded && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  // If user is already onboarded and attempts to revisit onboarding page, send to dashboard
  if (user.onboarded && location.pathname === '/onboarding') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
