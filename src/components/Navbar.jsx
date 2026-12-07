
import React, { useState, useEffect } from 'react';
import './Navbar.css';
import MenuOverlay from './MenuOverlay';
import logo from '../Images/newnavbarlogo.webp';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 0);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>

        {/* LOGO */}
        <Link
          to="/"
          className="logo-container"
          onClick={handleLinkClick}
        >
          <img
            src={logo}
            alt="HTI Logo"
            className="nav-logo-img"
          />
        </Link>

        {/* DESKTOP NAV */}
        <ul className="nav-links">

          <li>
            <Link to="/fellowship" onClick={handleLinkClick}>
              Fellowship
            </Link>
          </li>

          <li>
            <Link to="/gallery" onClick={handleLinkClick}>
              Gallery
            </Link>
          </li>

          <li>
            <Link to="/videos" onClick={handleLinkClick}>
              Video
            </Link>
          </li>

          <li className="phone-link">
            <a
              href="https://wa.me/923215000242"
              target="_blank"
              rel="noopener noreferrer"
            >
              +92(321)5000242
            </a>
          </li>

          <li>
            <Link to="/location" onClick={handleLinkClick}>
              Location
            </Link>
          </li>

          <li>
            <Link to="/contact" onClick={handleLinkClick}>
              Contact
            </Link>
          </li>

          <li
            className="menu-btn"
            onClick={toggleMenu}
          >
            MENU
            <span className="menu-icon">
              {isMenuOpen ? '✕' : '☰'}
            </span>
          </li>

        </ul>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span>MENU</span>
          <span className="mobile-menu-icon">
            {isMenuOpen ? '✕' : '☰'}
          </span>
        </button>

      </nav>

      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={handleLinkClick}
      />
    </>
  );
};

export default Navbar;
