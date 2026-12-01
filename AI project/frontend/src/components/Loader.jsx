import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ fullScreen = false, text = 'Loading...' }) => {
  if (fullScreen) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'var(--bg-app)',
        color: 'var(--text-primary)',
        gap: '1rem',
      }}>
        <Loader2 size={40} className="animate-spin text-purple" style={{ color: 'var(--color-purple)' }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 500 }}>{text}</p>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      gap: '0.75rem',
      color: 'var(--text-secondary)'
    }}>
      <Loader2 size={24} className="animate-spin" style={{ color: 'var(--color-purple)' }} />
      <span>{text}</span>
    </div>
  );
};

export default Loader;
