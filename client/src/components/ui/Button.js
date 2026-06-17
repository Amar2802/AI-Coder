import React from 'react';

const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  style = {},
  ...props
}) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
    fontWeight: '600',
    borderRadius: '8px',
    border: '1px solid transparent',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease',
    opacity: disabled || loading ? 0.6 : 1,
    outline: 'none',
    gap: '8px',
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--accent-color)',
      color: '#ffffff',
    },
    secondary: {
      backgroundColor: 'var(--bg-tertiary)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-color)',
    },
    danger: {
      backgroundColor: 'var(--color-error)',
      color: '#ffffff',
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: 'var(--accent-color)',
      color: 'var(--accent-color)',
    },
    text: {
      backgroundColor: 'transparent',
      color: 'var(--text-secondary)',
      border: 'none',
      padding: '0',
    }
  };

  const sizes = {
    sm: {
      padding: '6px 12px',
      fontSize: '13px',
    },
    md: {
      padding: '10px 20px',
      fontSize: '14px',
    },
    lg: {
      padding: '12px 28px',
      fontSize: '16px',
    },
  };

  // Hover state styles are handled by CSS class triggers or simple inline logic.
  // To avoid complex hooks for hover state, we can add a className for easy global CSS hover states
  const buttonStyle = {
    ...baseStyle,
    ...variants[variant],
    ...sizes[size],
    ...style,
  };

  return (
    <button
      type={type}
      style={buttonStyle}
      disabled={disabled || loading}
      onClick={onClick}
      className={`btn-hover-${variant}`}
      {...props}
    >
      {loading && (
        <span className="spinner-loader" style={spinnerStyle}></span>
      )}
      {children}
    </button>
  );
};

const spinnerStyle = {
  width: '16px',
  height: '16px',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  borderTop: '2px solid #ffffff',
  borderRadius: '50%',
  animation: 'spin 0.6s linear infinite',
};

// We will append button hover classes in client/src/styles/main.css to support animations
export default Button;
