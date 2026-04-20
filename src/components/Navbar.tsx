import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar glass-card">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-dot"></span>
          PORTFOLIO
        </Link>
        
        <div className="nav-links">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
          <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
        </div>

        <div className="theme-switcher">
          <button 
            onClick={() => toggleTheme('midnight')} 
            className={`theme-btn midnight ${theme === 'midnight' ? 'active' : ''}`}
            title="Midnight"
          >M</button>
          <button 
            onClick={() => toggleTheme('emerald')} 
            className={`theme-btn emerald ${theme === 'emerald' ? 'active' : ''}`}
            title="Emerald"
          >E</button>
          <button 
            onClick={() => toggleTheme('solarized')} 
            className={`theme-btn solarized ${theme === 'solarized' ? 'active' : ''}`}
            title="Solarized"
          >S</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
