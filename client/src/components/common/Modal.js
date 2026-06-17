import React, { useEffect } from 'react';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = '500px',
}) => {
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={backdropStyle} onClick={onClose}>
      <div
        style={{ ...modalStyle, maxWidth }}
        onClick={(e) => e.stopPropagation()} // prevents clicks inside modal from closing it
        className="animate-slide-up"
      >
        {/* Modal Header */}
        <div style={headerStyle}>
          <h3 style={titleStyle}>{title}</h3>
          <button onClick={onClose} style={closeButtonStyle} aria-label="Close modal">
            &times;
          </button>
        </div>

        {/* Modal Content */}
        <div style={bodyStyle}>
          {children}
        </div>
      </div>
    </div>
  );
};

// --- STYLING ---
const backdropStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(15, 23, 42, 0.6)', // dark transparent overlay
  backdropFilter: 'blur(4px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
  padding: '20px',
  animation: 'fadeIn 0.2s ease forwards',
};

const modalStyle = {
  width: '100%',
  backgroundColor: 'var(--bg-secondary)',
  borderRadius: '12px',
  border: '1px solid var(--border-color)',
  boxShadow: 'var(--shadow-lg)',
  display: 'flex',
  flexDirection: 'column',
  maxHeight: '90vh',
  overflow: 'hidden',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '16px 20px',
  borderBottom: '1px solid var(--border-color)',
};

const titleStyle = {
  fontSize: '18px',
  fontWeight: '700',
  color: 'var(--text-primary)',
};

const closeButtonStyle = {
  background: 'none',
  border: 'none',
  fontSize: '24px',
  color: 'var(--text-secondary)',
  cursor: 'pointer',
  padding: '4px 8px',
  lineHeight: 1,
  transition: 'color var(--transition-fast)',
};

const bodyStyle = {
  padding: '20px',
  overflowY: 'auto',
  fontSize: '14px',
};

export default Modal;
