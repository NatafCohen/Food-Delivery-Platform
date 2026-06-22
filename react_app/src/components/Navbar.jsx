import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { ThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

// the main logo that acts as a home button.
const BrandLogo = ({ isOwner }) => (
  <Link className="navbar-brand wolt-brand text-decoration-none me-4" to={isOwner ? "/owner-home-page" : "/"}>
    <img 
      src="/images/wolt-logo.png" 
      alt="Wolt Logo" 
      style={{ height: '70px', objectFit: 'contain' }}
    />
  </Link>
);

// a button to flip between dark mode and light mode
const ThemeToggleButton = ({ theme, toggleTheme }) => (
  <button className="theme-toggle" onClick={toggleTheme}>
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
);

// a dropdown menu where users can swap their active delivery address
const AddressDropdown = ({ user, activeAddress, switchActiveAddress }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  // if you click outside the dropdown, it automatically closes it.
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="dropdown me-4 position-relative" ref={dropdownRef}>
      {/* a button that shows your currently selected address */}
      <button 
        className="btn border-0 text-start d-flex align-items-center gap-2 px-2 rounded-3"
        type="button" 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
        style={{ backgroundColor: 'transparent', color: 'var(--text-color)', boxShadow: 'none' }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--search-bg)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <div className="rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '36px', height: '36px', backgroundColor: 'var(--brand-color)', color: 'white', fontSize: '1rem' }}>
          📍
        </div>
        <div className="d-flex flex-column lh-1">
          <span className="opacity-75" style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Delivery to
          </span>
          <span className="fw-bold d-flex align-items-center gap-1" style={{ fontSize: '0.95rem' }}>
            {activeAddress ? activeAddress.label || 'Selected Address' : "Select Address"}
            <span style={{ fontSize: '0.7rem' }}>▼</span>
          </span>
        </div>
      </button>    
      {/* the list of addresses that drops down when you click the button */}            
      <ul className={`dropdown-menu shadow-lg border-0 rounded-4 mt-2 p-2 ${isDropdownOpen ? 'show' : ''}`} style={{ backgroundColor: 'var(--page-surface)', minWidth: '280px', position: 'absolute', zIndex: 1050 }}>
        <li className="px-3 py-2 text-muted small fw-bold text-uppercase" style={{ letterSpacing: '0.5px', fontSize: '0.75rem' }}>
          Your Addresses
        </li>
        {user.addresses.map((addr) => (
          <li key={addr.id} className="mb-1">
            <button 
              className="dropdown-item d-flex align-items-center rounded-3 py-2 px-3 w-100 border-0" 
              style={{ 
                  color: addr.isActive ? 'var(--brand-color)' : 'var(--text-color)', 
                  backgroundColor: addr.isActive ? 'rgba(0, 163, 255, 0.08)' : 'transparent',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
              }}
              // switch the address and close the menu
              onClick={() => {
                switchActiveAddress(addr.id);
                setIsDropdownOpen(false);
              }}
              onMouseEnter={(e) => { if(!addr.isActive) e.currentTarget.style.backgroundColor = 'var(--navbar-bg)'; }}
              onMouseLeave={(e) => { if(!addr.isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <span className="me-3 fs-5">{addr.isHome ? '🏡' : '📍'}</span>
              <div className="d-flex flex-column w-100 overflow-hidden">
                 <strong style={{ fontSize: '0.9rem' }}>{addr.label}</strong>
                 <span className="small opacity-75 text-truncate" style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{addr.address}</span>
              </div>
              {/* show a little checkmark if this is the currently active address */}
              {addr.isActive && <span className="ms-2 fw-bold fs-5">✓</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// the search box in the middle of the navbar
const SearchBar = ({ setSearchQuery }) => (
  <form className="d-flex flex-grow-1 d-none d-lg-flex px-2" onSubmit={e => e.preventDefault()}>
    <input
      className="wolt-input wolt-search"
      type="search"
      placeholder="Search for Restaurants, cuisines, or dishes..."
      onChange={(e) => setSearchQuery(e.target.value)}
      style={{ maxWidth: '600px', width: '100%' }}
    />
  </form>
);
// what a restaurant owner sees on the right side of the navbar: theme toggle and logout
const OwnerActions = ({ theme, toggleTheme, handleLogout }) => (
  <div className="d-flex align-items-center gap-3 ms-auto">
    <ThemeToggleButton theme={theme} toggleTheme={toggleTheme} />
    <button onClick={handleLogout} className="wolt-btn wolt-btn-secondary">
      Log out
    </button>
  </div>
);

// what users see on the right side of the navbar: their profile pic if they are logged in, or login/signup buttons if they aren't.
const CustomerActions = ({ isLoggedIn, user, theme, toggleTheme, handleLogout }) => (
  <div className="d-flex align-items-center gap-3 ms-auto">
    {isLoggedIn && <ThemeToggleButton theme={theme} toggleTheme={toggleTheme} />}
    {isLoggedIn ? (
      <div className="d-flex align-items-center gap-3">
        <Link to="/profile" title="My Profile" className="d-flex align-items-center gap-2 text-decoration-none">
          <img 
            src={user.avatar} 
            alt="Profile" 
            className="rounded-circle wolt-profile-avatar shadow-sm" 
          />
          <span className="fw-bold" style={{ color: 'var(--text-color)' }}>
            Hi, {user?.displayName || user?.username || 'User'} 🖐️
          </span>
        </Link>
        <button onClick={handleLogout} className="wolt-btn wolt-btn-secondary">
          Log out
        </button>
      </div>
    ) : (
      <div className="d-flex align-items-center gap-3">
        <Link to="/login" className="wolt-btn wolt-btn-secondary text-decoration-none">Log in</Link>
        <Link to="/register" className="wolt-btn wolt-btn-primary text-decoration-none">Sign up</Link>
      </div>
    )}
  </div>
);


export default function Navbar({ setSearchQuery }) {
  const { user, logout, switchActiveAddress } = useAuth(); 
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  // when they click logout, sign them out and kick them back to the login page
  const handleLogout = () => {
    logout(); 
    navigate('/login');
  };

  const isLoggedIn = !!user; 
  const isOwner = user?.role === 'owner'; 
  const activeAddress = user?.addresses?.find(addr => addr.isActive);

  return (
    <nav className="navbar navbar-expand-lg wolt-navbar px-3 px-md-5 py-3 sticky-top shadow-sm">
      <div className="container-fluid align-items-center">
        
        <BrandLogo isOwner={isOwner} />
        {/* show a different navbar layout for restaurant owners vs regular users */}
        {isOwner ? (
          <OwnerActions 
            theme={theme} 
            toggleTheme={toggleTheme} 
            handleLogout={handleLogout} 
          />
        ) : (
          <>
            {isLoggedIn && user?.addresses?.length > 0 && (
              <AddressDropdown 
                user={user} 
                activeAddress={activeAddress} 
                switchActiveAddress={switchActiveAddress} 
              />
            )}
            
            <SearchBar setSearchQuery={setSearchQuery} />
            
            <CustomerActions 
              isLoggedIn={isLoggedIn} 
              user={user} 
              theme={theme} 
              toggleTheme={toggleTheme} 
              handleLogout={handleLogout} 
            />
          </>
        )}
      </div>
    </nav>
  );
}