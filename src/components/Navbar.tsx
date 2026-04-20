import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="nav-logo">
          MyPortfolio
        </NavLink>
        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? 'nav-links active' : 'nav-links'}
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? 'nav-links active' : 'nav-links'}
            >
              About Me
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/contact" 
              className={({ isActive }) => isActive ? 'nav-links active' : 'nav-links'}
            >
              Contact Me
            </NavLink>
          </li>
        </ul>
        <div className="theme-switcher">
          <button 
            onClick={() => toggleTheme('midnight')} 
            className={theme === 'midnight' ? 'theme-btn active' : 'theme-btn'}
            title="Midnight"
          >
            M
          </button>
          <button 
            onClick={() => toggleTheme('emerald')} 
            className={theme === 'emerald' ? 'theme-btn active' : 'theme-btn'}
            title="Emerald"
          >
            E
          </button>
          <button 
            onClick={() => toggleTheme('solarized')} 
            className={theme === 'solarized' ? 'theme-btn active' : 'theme-btn'}
            title="Solarized"
          >
            S
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
