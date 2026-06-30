import React from 'react';
import { AlertOctagon } from 'lucide-react';

const SOSButton = ({ onClick, type = "submit", disabled = false }) => {
  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="sos-button-flashing"
      style={{
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        background: 'var(--error)',
        color: '#ffffff',
        border: '8px solid rgba(239, 68, 68, 0.4)',
        fontSize: '28px',
        fontWeight: '800',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 30px rgba(239, 68, 68, 0.8)',
        marginTop: '16px'
      }}
    >
      <AlertOctagon size={48} />
      <span>SOS</span>
    </button>
  );
};

export default SOSButton;
