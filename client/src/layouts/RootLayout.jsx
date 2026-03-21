import { useEffect } from 'react';
import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import useAuthStore from '../store/authStore';
import { Toaster } from 'react-hot-toast';
import {
  HiOutlineHome,
  HiOutlineBuildingOffice2,
  HiOutlineArrowRightOnRectangle,
} from 'react-icons/hi2';

const RootLayout = () => {
  const { user, loading, logout, verifyAuth, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    verifyAuth();
  }, []);
  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--surface-elevated)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            fontSize: '0.9rem',
          },
          success: {
            iconTheme: {
              primary: 'var(--accent)',
              secondary: 'var(--surface-elevated)',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--danger)',
              secondary: 'var(--surface-elevated)',
            },
          },
        }}
      />

      {isAuthenticated && (
        <nav className="sidebar" id="main-sidebar">
          <div className="sidebar-brand">
            <div className="brand-icon ">
              <img src="/buyer.jpg" width={"100%"} height={"100%"} alt="buyerhub" />
            </div>
            <div className="brand-text">
              <h1>BuyerHub</h1>
              <span>Real Estate Portal</span>
            </div>
          </div>

          <div className="sidebar-nav">
            <Link
              to="/dashboard"
              className="nav-link"
              activeProps={{ className: 'nav-link active' }}
              id="nav-dashboard"
            >
              <HiOutlineHome />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/properties"
              className="nav-link"
              activeProps={{ className: 'nav-link active' }}
              id="nav-properties"
            >
              <HiOutlineBuildingOffice2 />
              <span>Properties</span>
            </Link>
          </div>

          <div className="sidebar-footer">
            <div className="user-card" id="user-card">
              <div className="user-avatar">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div className="user-info">
                <p className="user-name">{user?.name}</p>
                <p className="user-role">{user?.role}</p>
              </div>
            </div>
            <button
              className="btn btn-ghost btn-logout"
              onClick={handleLogout}
              id="btn-logout"
            >
              <HiOutlineArrowRightOnRectangle />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      )}

      <main
        className={isAuthenticated ? 'main-content with-sidebar' : 'main-content'}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
