import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<string>(localStorage.getItem('theme') || 'dark');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const handleMobileLogout = () => {
    logout();
    closeMobile();
  };

  return (
    <>
      <nav className="navbar glass">
        <Link to="/" className="navbar-logo" onClick={closeMobile}>
          Personal
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links desktop-only">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
          <NavLink to="/blogs" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Blogs
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            About
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <LayoutDashboard size={16} /> Dashboard
                </span>
              </NavLink>
              <div className="avatar-nav" onClick={logout} title="Click to Log Out" style={{ marginLeft: '10px' }}>
                <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
                <LogOut size={15} style={{ color: 'var(--text-secondary)' }} />
              </div>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary" style={{ padding: '8px 18px', borderRadius: '6px' }}>
              Login
            </NavLink>
          )}

          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile controls row */}
        <div className="mobile-controls-row">
          <button onClick={toggleTheme} className="theme-toggle-btn mobile-only" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-toggle mobile-only" aria-label="Toggle Menu">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="mobile-menu-drawer glass animate-fade-in">
          <NavLink to="/" onClick={closeMobile} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
          <NavLink to="/blogs" onClick={closeMobile} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Blogs
          </NavLink>
          <NavLink to="/about" onClick={closeMobile} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            About
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" onClick={closeMobile} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <LayoutDashboard size={18} /> Dashboard
                </span>
              </NavLink>
              <button onClick={handleMobileLogout} className="btn btn-secondary" style={{ width: '100%', gap: '8px' }}>
                <LogOut size={16} /> Logout ({user.name})
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMobile} className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Login / Sign Up
            </NavLink>
          )}
        </div>
      )}
    </>
  );
};
