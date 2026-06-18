import { useState, useEffect } from 'react';
import { PillMenu } from './MenuBtn';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);

  // Scroll listener for dynamic theme changes
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      // Subtle glass backdrop on hero scroll
      if (scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Transition to light theme when scrolling into the About section
      // Hero section height is 180vh, so transition around 170vh
      if (scrollY > viewportHeight * 1.7) {
        setLightTheme(true);
      } else {
        setLightTheme(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set correct state
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetSelector) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetSelector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${lightTheme ? 'light-theme' : ''}`}>
      <div className="navbar-container">
        {/* Left: Logo & Brand Name */}
        <div 
          className="navbar-left"
          onClick={(e) => handleLinkClick(e, '.hero')}
        >
          <div className="navbar-logo-wrapper">
            <svg viewBox="0 0 100 100" className="navbar-logo" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" />
              <path d="M50 30 V70 M30 50 H70" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
              <circle cx="50" cy="50" r="10" fill="currentColor" />
            </svg>
          </div>
          <span className="navbar-brand">DIALECT</span>
        </div>

        {/* Right: Interactive Controls / Clock */}
        <div className="navbar-right">
          <PillMenu />
        </div>
      </div>
    
    </nav>
  );
};

export default Navbar;