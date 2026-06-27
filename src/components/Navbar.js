import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="masthead">
      <div className="masthead-inner">
        <Link to="/" className="masthead-logo">
          Content<span>Sphere</span>
        </Link>
        <div className="masthead-links">
          {user ? (
            <>
              <Link to="/" className={'masthead-link' + (isActive('/') ? ' active' : '')}>Index</Link>
              <Link to="/write" className={'masthead-link' + (isActive('/write') ? ' active' : '')}>Write</Link>
              <span className="user-chip">{user.name}</span>
              <button onClick={handleLogout} className="btn-secondary">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="masthead-link">Sign in</Link>
              <Link to="/register" className="btn-primary">Get started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;