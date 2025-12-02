import React, { useState, useEffect } from 'react';
import '../styles/gym-banner.css';

const GymBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check sessionStorage for dismissal timestamp in current session
    const dismissedTimestamp = sessionStorage.getItem('gymBannerDismissedTime');
    if (dismissedTimestamp) {
      const dismissedTime = parseInt(dismissedTimestamp, 10);
      const currentTime = Date.now();
      const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds

      if (currentTime - dismissedTime < oneHour) {
        setIsVisible(false);
      } else {
        // Clear expired timestamp - show banner again after 1 hour
        sessionStorage.removeItem('gymBannerDismissedTime');
      }
    }
  }, []);

  // Update body padding when visibility changes
  useEffect(() => {
    if (!isVisible) {
      document.body.style.paddingBottom = '0';
    }
  }, [isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    // Set timestamp in sessionStorage (only affects current tab)
    sessionStorage.setItem('gymBannerDismissedTime', Date.now().toString());
  };

  if (!isVisible) return null;

  return (
    <div className="gym-banner">
      <div className="gym-banner-content">
        <p className="gym-banner-text">
          This gym is a simulated browser environment designed for you to test your Amazon Nova Act agents. Visit{' '}
          <a 
            href="https://nova.amazon.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="gym-banner-link"
          >
            nova.amazon.com
          </a>
          {' '}for terms that apply.
        </p>
        <button 
          className="gym-banner-close" 
          onClick={handleDismiss}
          aria-label="Dismiss banner"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default GymBanner;
