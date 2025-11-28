import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
  showNavigation?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showNavigation = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on NextDot pages
  const isNextDotPage = location.pathname.startsWith('/next-dot');
  const baseUrl = isNextDotPage ? '/next-dot' : '';

  const handleLogoClick = () => {
    if (isNextDotPage) {
      navigate('/next-dot');
    } else {
      navigate('/');
    }
  };

  const handleNavClick = (path: string, hash?: string) => {
    const fullPath = `${baseUrl}${path}`;
    
    if (hash && location.pathname === fullPath) {
      // If we're on the target page and clicking a hash link, scroll to section
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (hash) {
      // If we're not on the target page, navigate then scroll
      navigate(fullPath);
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      navigate(fullPath);
    }
  };

  const clearBookingData = () => {
    // Clear all booking-related localStorage data for a fresh start
    localStorage.removeItem('nextdotBookingStep1');
    localStorage.removeItem('nextdotBookingStep2');
    localStorage.removeItem('nextdotBookingStep3');
    localStorage.removeItem('nextdotBookingStep4');
    localStorage.removeItem('nextdotBookingStep5');
  };

  const handleSignUpClick = () => {
    clearBookingData();
    navigate(`${baseUrl}/booking/step/1`);
  };

  return (
    <nav className="header">
      <div className="container">
        <div className="header-content">
          <div 
            className="logo-container" 
            onClick={handleLogoClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoClick();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Return to home page"
            style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div className="logo-text">NextDot</div>
            <div className="logo-subtext">TRAVELS</div>
          </div>
          
          {showNavigation && (
            <>
              <ul className="nav-links">
                <li>
                  <span 
                    className="nav-link"
                    onClick={() => handleNavClick('/', '#destinations')}
                  >
                    Destinations
                  </span>
                </li>
                <li>
                  <span 
                    className="nav-link"
                    onClick={() => handleNavClick('/search')}
                  >
                    Book Your Journey
                  </span>
                </li>
                <li>
                  <span 
                    className="nav-link"
                    onClick={() => handleNavClick('/why-go')}
                  >
                    Why Go
                  </span>
                </li>
              </ul>
              
              <button 
                className="header-cta-button"
                onClick={handleSignUpClick}
              >
                Sign Up to Go Next
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;