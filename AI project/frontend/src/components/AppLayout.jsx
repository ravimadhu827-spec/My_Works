import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const getTitleFromPath = (path) => {
  switch (path) {
    case '/dashboard': return 'Dashboard';
    case '/interview-prep': return 'Technical Interview Preparation';
    case '/coding-practice': return 'Interactive Coding Practice';
    case '/debugger': return 'AI Code Debugger';
    case '/mock-interview': return 'AI Mock Interview';
    case '/progress': return 'Progress Tracking & Analytics';
    case '/bookmarks': return 'Saved Bookmarks';
    case '/history': return 'Activity & Submission History';
    case '/profile': return 'User Profile & Settings';
    default: return 'CodeCoach AI';
  }
};

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const pageTitle = getTitleFromPath(location.pathname);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-app)' }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div style={{
        flex: 1,
        marginLeft: '260px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        transition: 'margin-left 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }} className="main-content-wrapper">
        <Navbar
          isLanding={false}
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          title={pageTitle}
        />

        <main style={{ flex: 1, padding: '1.5rem', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
