import React, { useState, useEffect } from 'react';
import { MdLightMode, MdDarkMode } from 'react-icons/md';

const Header = ({ onThemeToggle, isDarkMode }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="header-top">
        <div className="time-display">
          {currentTime.toLocaleTimeString()}
        </div>
        <button 
          onClick={onThemeToggle} 
          className="theme-toggle"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <MdLightMode /> : <MdDarkMode />}
        </button>
      </div>
      <h1>React QuickView - Advanced Product Showcase</h1>
      <div className="react-label header-label">📍 JSX + Fragments + useEffect</div>
      <p>Comprehensive demonstration of React concepts with advanced patterns</p>
    </>
  );
};

export default Header;