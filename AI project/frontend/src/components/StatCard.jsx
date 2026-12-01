import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'purple' }) => {
  const colorMap = {
    purple: { bg: 'var(--color-purple-light)', text: 'var(--color-purple)' },
    blue: { bg: 'var(--color-blue-light)', text: 'var(--color-blue)' },
    green: { bg: 'var(--color-success-bg)', text: 'var(--color-success)' },
    amber: { bg: 'var(--color-warning-bg)', text: 'var(--color-warning)' },
  };

  const current = colorMap[color] || colorMap.purple;

  return (
    <div className="card stat-card" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1.25rem 1.5rem',
      borderRadius: '0.85rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div>
        <p style={{
          fontSize: '0.825rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          marginBottom: '0.35rem'
        }}>
          {title}
        </p>
        <h3 style={{
          fontSize: '1.85rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.1
        }}>
          {value}
        </h3>
        {subtitle && (
          <p style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {subtitle}
          </p>
        )}
      </div>

      {Icon && (
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          backgroundColor: current.bg,
          color: current.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <Icon size={24} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
