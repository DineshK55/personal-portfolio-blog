import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<string>(localStorage.getItem('theme') || 'dark');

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

  return (
    <nav className="navbar glass">
      <Link to="/" className="navbar-logo">
        Personal
      </Link>

      <div className="navbar-links">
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
              <LogOut size={15} style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} />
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
    </nav>
  );
};
