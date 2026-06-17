import React from 'react';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  style = {},
  labelStyle = {},
  containerStyle = {},
  ...props
}) => {
  return (
    <div style={{ ...containerStyle, marginBottom: '16px', display: 'flex', flexDirection: 'column', width: '100%' }}>
      {label && (
        <label
          htmlFor={name}
          style={{
            marginBottom: '6px',
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            ...labelStyle,
          }}
        >
          {label}
          {required && <span style={{ color: 'var(--color-error)', marginLeft: '4px' }}>*</span>}
        </label>
      )}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        style={{
          width: '100%',
          padding: '10px 14px',
          fontSize: '14px',
          fontFamily: 'inherit',
          color: 'var(--text-primary)',
          backgroundColor: 'var(--bg-secondary)',
          border: `1px solid ${error ? 'var(--color-error)' : 'var(--border-color)'}`,
          borderRadius: '8px',
          outline: 'none',
          transition: 'all 0.15s ease',
          boxShadow: error ? '0 0 0 3px var(--color-error-bg)' : 'none',
          cursor: disabled ? 'not-allowed' : 'text',
          opacity: disabled ? 0.7 : 1,
          ...style,
        }}
        onFocus={(e) => {
          if (!error) {
            e.target.style.borderColor = 'var(--accent-color)';
            e.target.style.boxShadow = '0 0 0 3px var(--accent-light)';
          }
        }}
        onBlur={(e) => {
          if (!error) {
            e.target.style.borderColor = 'var(--border-color)';
            e.target.style.boxShadow = 'none';
          }
        }}
        {...props}
      />
      {error && (
        <span
          style={{
            marginTop: '4px',
            fontSize: '12px',
            color: 'var(--color-error)',
            fontWeight: '500',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
