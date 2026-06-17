import React, { createContext, useState, useCallback } from 'react';

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      
      {/* Toast Notification Container Overlay */}
      <div style={containerStyle}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              ...toastStyle,
              ...typeStyles[toast.type],
            }}
            onClick={() => removeToast(toast.id)}
          >
            <span style={iconStyle}>{typeIcons[toast.type]}</span>
            <span style={messageStyle}>{toast.message}</span>
            <button style={closeButtonStyle}>&times;</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// --- STYLING (Vanilla CSS Objects for Toast system self-containment) ---

const containerStyle = {
  position: 'fixed',
  top: '20px',
  right: '20px',
  zIndex: 9999,
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  maxWidth: '400px',
  width: '100%',
  pointerEvents: 'none', // lets pointer pass through empty zones
};

const toastStyle = {
  pointerEvents: 'auto', // allows clicking on the toasts
  display: 'flex',
  alignItems: 'center',
  padding: '12px 16px',
  borderRadius: '8px',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  userSelect: 'none',
  animation: 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards',
  transition: 'transform 0.15s ease',
};

const typeStyles = {
  success: {
    backgroundColor: '#10b981', // green-500
    borderLeft: '4px solid #047857',
  },
  error: {
    backgroundColor: '#ef4444', // red-500
    borderLeft: '4px solid #b91c1c',
  },
  warning: {
    backgroundColor: '#f59e0b', // amber-500
    borderLeft: '4px solid #d97706',
  },
  info: {
    backgroundColor: '#3b82f6', // blue-500
    borderLeft: '4px solid #1d4ed8',
  },
};

const typeIcons = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

const iconStyle = {
  marginRight: '10px',
  fontSize: '16px',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
};

const messageStyle = {
  flex: 1,
};

const closeButtonStyle = {
  background: 'none',
  border: 'none',
  color: 'inherit',
  fontSize: '18px',
  cursor: 'pointer',
  paddingLeft: '10px',
  opacity: 0.7,
};
