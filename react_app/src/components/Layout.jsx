import React, { useContext, useEffect, useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import { ThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user } = useAuth();
  const isLoggedIn = !!user;
  // grab the current theme (light/dark) and the function to flip it from our context
  const { theme, toggleTheme } = useContext(ThemeContext);
  // keep track of whatever the user types into the search bar
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  // whenever the theme changes, stick it on the body tag
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // a list of pages where we don't want the navbar in
  const authRoutes = ['/login', '/register', '/register-owner'];
  const isAuthRoute = authRoutes.includes(location.pathname);

  return (
    <div className="main-app-container d-flex flex-column min-vh-100" data-theme={theme}>
      {/* if we are in authRoutes, show a simple header */}
      {isAuthRoute ? (
        <div className="d-flex justify-content-between align-items-center px-4 py-3">
            <Link to="/" className="text-decoration-none wolt-brand">
               <img 
                src="/images/wolt-logo.png" 
                alt="Wolt Logo" 
                style={{ height: '70px', objectFit: 'contain' }}
              />
            </Link>
            <div className="d-flex align-items-center gap-3">
              {/* button to swap between dark and light mode */}
              {isLoggedIn && (
                <button className="theme-toggle" onClick={toggleTheme}>
                  {theme === 'light' ? '🌙' : '☀️'}
                </button>
              )}
                <Link to="/" className="text-decoration-none wolt-btn wolt-btn-secondary">
                    &larr; Back
                </Link>
            </div>
        </div>
      ) : (
        <Navbar setSearchQuery={setSearchQuery} />
      )}

      <main className="page-wrapper container flex-grow-1 py-4">
        <Outlet context={{ searchQuery }} />
      </main>
    </div>
  );
}