import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brandData, navLinks } from '../data/navBarData';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top border-bottom py-3">
      <div className="container">
        <Link
          className="navbar-brand d-flex flex-column align-items-center lh-1 text-dark"
          to={brandData.homePath}
          onClick={handleNavClick}
        >
          <img
            src={brandData.logoSrc}
            height="45"
          />
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={handleToggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
          id="vineNavbar"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3 align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.id}>
                <Link
                  className="nav-link text-uppercase small px-2 nav-stroke nav-hover"
                  style={{ letterSpacing: '0.08em' }}
                  to={link.path}
                  onClick={handleNavClick}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;