import React from 'react';

const Card = ({
  children,
  className = '',
  onClick,
  style = {},
  hoverable = true,
  ...props
}) => {
  const cardStyle = {
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    padding: '24px',
    boxShadow: 'var(--shadow-sm)',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: onClick ? 'pointer' : 'default',
    ...style,
  };

  return (
    <div
      style={cardStyle}
      onClick={onClick}
      className={`${hoverable ? 'glass-card' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
