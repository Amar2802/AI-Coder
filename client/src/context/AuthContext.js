import React, { createContext, useState, useEffect, useContext } from 'react';
import api, { setAccessToken } from '../api/client.js';
import { ToastContext } from './ToastContext.js';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useContext(ToastContext);

  // Recover session automatically on application start
  useEffect(() => {
    const recoverSession = async () => {
      try {
        const res = await api.post('/auth/refresh-token');
        setAccessToken(res.data.accessToken);
        setUser(res.data.user);
      } catch (err) {
        // Session cookie not present or invalid - user is guest
        setAccessToken('');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    recoverSession();
  }, []);

  /**
   * Log in user with email & password.
   */
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      setAccessToken(res.data.accessToken);
      setUser(res.data.user);
      addToast('Welcome back!', 'success');
      return res.data.user;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please check credentials.';
      addToast(message, 'error');
      throw error;
    }
  };

  /**
   * Register a new account.
   */
  const register = async (name, email, password) => {
    try {
      const res = await api.post('/auth/register', { name, email, password });
      addToast(res.data.message || 'Registration successful! Check email to verify.', 'success', 6000);
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed.';
      addToast(message, 'error');
      throw error;
    }
  };

  /**
   * Log out current session.
   */
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      // Proceed with local logout even if server revocation fails
    } finally {
      setAccessToken('');
      setUser(null);
      addToast('Successfully logged out.', 'info');
    }
  };

  /**
   * Update Profile Details (Onboarding & Profile updates).
   */
  const updateProfile = async (profileData) => {
    try {
      const res = await api.put('/users/profile', profileData);
      setUser(res.data.user);
      addToast('Profile updated successfully!', 'success');
      return res.data.user;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile.';
      addToast(message, 'error');
      throw error;
    }
  };

  /**
   * Upload Avatar image.
   */
  const uploadAvatar = async (formData) => {
    try {
      const res = await api.post('/users/profile/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setUser((prev) => ({ ...prev, profileImage: res.data.profileImage }));
      addToast('Avatar uploaded successfully!', 'success');
      return res.data.profileImage;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to upload avatar.';
      addToast(message, 'error');
      throw error;
    }
  };

  /**
   * Upload CV/Resume PDF.
   */
  const uploadResume = async (formData) => {
    try {
      const res = await api.post('/users/profile/resume', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setUser((prev) => ({ ...prev, resumeUrl: res.data.resumeUrl }));
      addToast('Resume uploaded successfully!', 'success');
      return res.data.resumeUrl;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to upload resume.';
      addToast(message, 'error');
      throw error;
    }
  };

  /**
   * Change user password.
   */
  const changePassword = async (oldPassword, newPassword) => {
    try {
      const res = await api.put('/auth/change-password', { oldPassword, newPassword });
      addToast('Password changed successfully!', 'success');
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update password.';
      addToast(message, 'error');
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        uploadAvatar,
        uploadResume,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
