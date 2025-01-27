import React, { useState } from 'react';
import { FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../styles/index.css';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header id="header">
      <nav className='navbar'>
        <Link to='/' className='logo'>Savory Bites</Link>
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to='/menu'>Menu</Link></li>
          <li><Link to='/contact'>Contact</Link></li>
        </ul>
        <div className="account">
          <Link to="/login">Login</Link>
          <Link to='/join' className='btn-join'>JOIN US <FaArrowRight /></Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;