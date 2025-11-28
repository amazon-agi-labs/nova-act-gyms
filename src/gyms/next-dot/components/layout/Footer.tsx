import React from 'react';
import '../../styles/footer.css';

const Footer: React.FC = () => {
  const version = '1.0.0';

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-brand">NextDot Travels</span>
          <span className="footer-separator">•</span>
          <span className="footer-tagline">Beyond the Pale Blue Dot</span>
          <span className="footer-separator">•</span>
          <a 
            href="https://nova.amazon.com/act/gym" 
            className="footer-gym-link"
          >
            Nova Act Gym Home
          </a>
        </div>
        <div className="footer-right">
          <a 
            href="https://github.com/amazon-agi-labs/nova-act-gyms" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-version"
          >
            v{" "}{version}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
