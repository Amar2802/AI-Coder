import React from 'react';

const Alert = ({
  message,
  type = 'error',
  style = {},
  ...props
}) => {
  if (!message) return null;

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '16px',
    border: '1px solid transparent',
    gap: '10px',
    animation: 'fadeIn 0.25s ease',
    ...style,
  };

  const types = {
    error: {
      backgroundColor: 'var(--color-error-bg)',
      color: 'var(--color-error)',
      borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    success: {
      backgroundColor: 'var(--color-success-bg)',
      color: 'var(--color-success)',
      borderColor: 'rgba(16, 185, 129, 0.2)',
    },
    warning: {
      backgroundColor: 'var(--color-warning-bg)',
      color: 'var(--color-warning)',
      borderColor: 'rgba(245, 158, 11, 0.2)',
    },
    info: {
      backgroundColor: 'var(--color-info-bg)',
      color: 'var(--color-info)',
      borderColor: 'rgba(59, 130, 246, 0.2)',
    },
  };

  const icons = {
    error: '⚠️',
    success: '✅',
    warning: '💡',
    info: 'ℹ️',
  };

  const alertStyle = {
    ...baseStyle,
    ...types[type],
  };

  return (
    <div style={alertStyle} {...props}>
      <span style={{ fontSize: '16px', display: 'flex', alignItems: 'center' }}>
        {icons[type]}
      </span>
      <span style={{ flex: 1 }}>{message}</span>
    </div>
  );
};

export default Alert;
