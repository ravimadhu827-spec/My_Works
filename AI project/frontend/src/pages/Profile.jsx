import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  Mail,
  Lock,
  Save,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Profile = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    preferredTechnology: 'Java',
    learningGoal: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const [profileMsg, setProfileMsg] = useState({ text: '', isError: false });
  const [passwordMsg, setPasswordMsg] = useState({ text: '', isError: false });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        preferredTechnology: user.preferredTechnology || 'Java',
        learningGoal: user.learningGoal || '',
      });
    }
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg({ text: '', isError: false });

    try {
      setSavingProfile(true);
      const res = await api.put('/profile', formData);
      updateUser(res.data);
      setProfileMsg({ text: 'Profile updated successfully!', isError: false });
    } catch (err) {
      console.error(err);
      setProfileMsg({ text: err.response?.data?.message || 'Failed to update profile', isError: true });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMsg({ text: '', isError: false });

    if (passwordData.newPassword.length < 6) {
      setPasswordMsg({ text: 'New password must be at least 6 characters', isError: true });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordMsg({ text: 'New password and confirmation do not match', isError: true });
      return;
    }

    try {
      setSavingPassword(true);
      await api.post('/profile/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      setPasswordMsg({ text: 'Password successfully updated!', isError: false });
      setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      console.error(err);
      setPasswordMsg({ text: err.response?.data?.message || 'Failed to change password. Verify your current password.', isError: true });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '850px', margin: '0 auto' }} className="animate-fade-in">
      {/* Account Info Header */}
      <div className="card" style={{
        padding: '2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-purple) 0%, var(--color-blue) 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            fontWeight: 800,
            boxShadow: '0 4px 14px rgba(124, 58, 237, 0.3)'
          }}>
            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
              {user?.fullName || 'User'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
              {user?.email}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge badge-purple">{user?.role || 'ROLE_USER'}</span>
              <span className="badge badge-blue">Target: {formData.preferredTechnology}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="btn-secondary"
          style={{
            borderColor: 'var(--color-danger)',
            color: 'var(--color-danger)',
            backgroundColor: 'var(--color-danger-bg)'
          }}
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Grid: Edit Profile (Left) & Change Password (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {/* Profile Details Form */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <UserIcon size={20} color="var(--color-purple)" />
            <span>Profile Details</span>
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Update your personal info and interview preparation focus
          </p>

          {profileMsg.text && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 0.85rem',
              borderRadius: '0.45rem',
              backgroundColor: profileMsg.isError ? 'var(--color-danger-bg)' : 'var(--color-success-bg)',
              color: profileMsg.isError ? 'var(--color-danger)' : 'var(--color-success)',
              fontSize: '0.85rem',
              marginBottom: '1rem',
            }}>
              {profileMsg.isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>{profileMsg.text}</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Email Address (Read-only)
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="input-field"
                style={{ opacity: 0.7, cursor: 'not-allowed' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Preferred Technology Focus
              </label>
              <select
                value={formData.preferredTechnology}
                onChange={(e) => setFormData({ ...formData, preferredTechnology: e.target.value })}
                className="input-field"
              >
                <option value="Java">Java / Core & Spring</option>
                <option value="Full Stack">Full Stack (Java + React)</option>
                <option value="React">Frontend React</option>
                <option value="SQL">Database & SQL</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Primary Learning Goal
              </label>
              <input
                type="text"
                value={formData.learningGoal}
                onChange={(e) => setFormData({ ...formData, learningGoal: e.target.value })}
                placeholder="e.g. Master system design and full stack interviews"
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="btn-primary"
              style={{ padding: '0.75rem', marginTop: '0.5rem' }}
            >
              <Save size={16} />
              <span>{savingProfile ? 'Saving...' : 'Save Profile Changes'}</span>
            </button>
          </form>
        </div>

        {/* Change Password Form */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <KeyRound size={20} color="var(--color-blue)" />
            <span>Security & Password</span>
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Ensure your account uses a strong, unique password
          </p>

          {passwordMsg.text && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 0.85rem',
              borderRadius: '0.45rem',
              backgroundColor: passwordMsg.isError ? 'var(--color-danger-bg)' : 'var(--color-success-bg)',
              color: passwordMsg.isError ? 'var(--color-danger)' : 'var(--color-success)',
              fontSize: '0.85rem',
              marginBottom: '1rem',
            }}>
              {passwordMsg.isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>{passwordMsg.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Current Password
              </label>
              <input
                type="password"
                required
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                className="input-field"
                placeholder="Enter current password"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                New Password
              </label>
              <input
                type="password"
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="input-field"
                placeholder="Min 6 characters"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={passwordData.confirmNewPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmNewPassword: e.target.value })}
                className="input-field"
                placeholder="Re-enter new password"
              />
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="btn-primary"
              style={{ padding: '0.75rem', marginTop: '0.5rem' }}
            >
              <ShieldCheck size={16} />
              <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
