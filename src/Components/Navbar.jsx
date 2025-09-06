import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import the Link component
import '../styles/Navbar.css'; // Assuming you have this CSS file from the first step

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        {/* Link the logo to the homepage */}
        <Link to="/">FASCO</Link> 
      </div>
      <nav className="navbar-links">
        <ul>
          {/* 2. Replace <a> tags with Link components */}
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li> {/* This is the key change */}
          <li><Link to="/deals">Deals</Link></li>
          <li><Link to="/new-arrivals">New Arrivals</Link></li>
          <li><Link to="/packages">Packages</Link></li>
        </ul>
      </nav>
      <div className="navbar-auth">
        <Link to="/signin" className="signin-link">Sign in</Link>
        <Link to="/signup" className="signup-button">Sign Up</Link>
      </div>
    </header>
  );
};

export default Navbar;