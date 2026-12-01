import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, Code2, Sparkles, User as UserIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ isLanding = false, onToggleSidebar, title = 'Dashboard' }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isLanding) {
    return (
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backgroundColor: 'var(--bg-navbar)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-subtle)',
        transition: 'all var(--transition-normal)',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0.85rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--color-purple) 0%, var(--color-blue) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
            }}>
              <Code2 size={22} />
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              CodeCoach <span style={{ color: 'var(--color-purple)' }}>AI</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <a href="#features" style={{ fontSize: '0.925rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Features</a>
            <a href="#how-it-works" style={{ fontSize: '0.925rem', fontWeight: 500, color: 'var(--text-secondary)' }}>How It Works</a>
            <a href="#about" style={{ fontSize: '0.925rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Why CodeCoach</a>
          </nav>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <ThemeToggle />

            {isAuthenticated ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary"
                style={{ padding: '0.55rem 1.25rem', fontSize: '0.875rem' }}
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    padding: '0.55rem 1rem',
                  }}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                  style={{ padding: '0.55rem 1.25rem', fontSize: '0.875rem' }}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
    );
  }

  // Authenticated App Navbar
  return (
    <header style={{
      height: '64px',
      backgroundColor: 'var(--bg-navbar)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      transition: 'background-color var(--transition-normal)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleSidebar}
          className="mobile-menu-btn"
          aria-label="Toggle Navigation Menu"
          style={{
            display: 'none',
            padding: '8px',
            borderRadius: '8px',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Menu size={20} />
        </button>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
          {title}
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <ThemeToggle />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.35rem 0.65rem',
          borderRadius: '20px',
          border: '1px solid var(--border-subtle)',
          background: 'var(--bg-card)',
          cursor: 'pointer',
        }}
        onClick={() => navigate('/profile')}
        >
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-purple)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 700,
          }}>
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }} className="user-name-text">
            {user?.fullName?.split(' ')[0] || 'User'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
