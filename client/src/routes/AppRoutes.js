import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.js';
import PublicRoute from './PublicRoute.js';

// Pages
import Landing from '../pages/Landing.js';
import Login from '../pages/Login.js';
import Signup from '../pages/Signup.js';
import Onboarding from '../pages/Onboarding.js';
import Dashboard from '../pages/Dashboard.js';
import Profile from '../pages/Profile.js';
import Settings from '../pages/Settings.js';
import AdminStats from '../pages/AdminStats.js';
import About from '../pages/About.js';
import Contact from '../pages/Contact.js';
import VerifyEmail from '../pages/VerifyEmail.js';
import ResetPassword from '../pages/ResetPassword.js';
import NotFound from '../pages/NotFound.js';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes accessible to everyone */}
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/verify-email/:token" element={<VerifyEmail />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* Guest Only Routes (diverts authenticated users) */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        }
      />

      {/* Protected User Workspace Routes */}
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/:id"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Protected Admin Only Routes */}
      <Route
        path="/admin/stats"
        element={
          <ProtectedRoute>
            <AdminStats />
          </ProtectedRoute>
        }
      />

      {/* 404 Catch-All */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default AppRoutes;
