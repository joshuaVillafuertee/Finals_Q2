import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useTodos } from '../hooks/useTodos';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isDark, toggleTheme } = useTheme();
  const { chainValid } = useTodos();

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      {!chainValid && (
        <div className="chain-warning">
          🚨 REDACTED/TEMPERED - Blockchain integrity compromised!
        </div>
      )}
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">Todo Manager</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>&copy; 2024 Todo Management System - Finals Q2</p>
      </footer>
    </div>
  );
};

export default Layout;
