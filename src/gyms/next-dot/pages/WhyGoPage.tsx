import React, { useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/why-go.css';

const WhyGoPage: React.FC = () => {
  const navigate = useNextDotNavigate();

  useEffect(() => {
    // Add interactive hover effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    
    const handleMouseEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      target.style.transform = 'translateY(-10px) scale(1.05)';
    };
    
    const handleMouseLeave = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      target.style.transform = 'translateY(0) scale(1)';
    };

    statCards.forEach(card => {
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup event listeners
    return () => {
      statCards.forEach(card => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div className="why-go-page">
      <Header />
      
      <div className="container" style={{ paddingTop: '120px' }}>
        {/* Hero Section */}
        <div className="why-go-hero">
          <h1 className="hero-title">Why Go?</h1>
          <p className="hero-subtitle">
            Because humanity was never meant to stay in one place. Because there are worlds waiting to be discovered. 
            Because you deserve to see what's beyond the horizon.
          </p>

          {/* Planet Journey Graphic */}
          <div className="planet-journey">
            <div className="planet earth">
              <div className="planet-orb earth">
                <div className="planet-detail detail-1"></div>
                <div className="planet-detail detail-2"></div>
                <div className="planet-detail detail-3"></div>
              </div>
              <div className="planet-label">The Pale Blue Dot</div>
            </div>

            <div className="journey-arrow">→</div>

            <div className="planet destination">
              <div className="planet-orb destination">
                <div className="planet-detail detail-4"></div>
                <div className="planet-detail detail-5"></div>
              </div>
              <div className="planet-label">Your Next Dot</div>
            </div>
          </div>
        </div>

        {/* Reason 1: The Adventure */}
        <div className="reason-section">
          <div className="reason-content">
            <h2>The Adventure of a Lifetime</h2>
            <p>
              You'll witness three sunrises on TRAPPIST-1e. Walk beneath crimson skies on Proxima Centauri b where the star never sets. 
              Float in the bioluminescent oceans of LHS 1140 b, where entire ecosystems glow in the dark.
            </p>
            <p>
              These aren't vacations—they're entirely new chapters of existence. Every world has its own rhythm, its own beauty, 
              its own mysteries waiting to be understood.
            </p>
            <p>
              Imagine being among the first humans to leave footprints on an alien shore. To taste water from another world's rain. 
              To look up and see constellations no one from Earth has ever mapped.
            </p>
          </div>
          <div className="reason-visual">
            <div className="planet-cluster">
              <div className="mini-planet planet-1"></div>
              <div className="mini-planet planet-2"></div>
              <div className="mini-planet planet-3"></div>
              <div className="mini-planet planet-4"></div>
              <div className="mini-planet planet-5"></div>
              <div className="mini-planet planet-6"></div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🌍</div>
            <div className="stat-number">7</div>
            <div className="stat-label">Worlds Ready<br />for Travel Now</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✨</div>
            <div className="stat-number">2.4M</div>
            <div className="stat-label">Pioneers Who've<br />Already Made the Journey</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-number">99.7%</div>
            <div className="stat-label">Safe Arrival Rate<br />Across All Routes</div>
          </div>
        </div>

        {/* Reason 2: Build Something New */}
        <div className="reason-section reverse">
          <div className="reason-content">
            <h2>Build Something New</h2>
            <p>
              On Kepler-442b, colonists are constructing the first exoplanet university. On TOI-700 d, artists are creating sculptures 
              that play with the planet's unique tidal forces. On Ross 128 b, engineers are designing architecture that works with 1.0g 
              gravity but an entirely different atmosphere.
            </p>
            <p>
              These worlds need dreamers, builders, creators. They need people who see possibility where others see the unknown. 
              Every profession matters. Every skill contributes. Every person who arrives adds to something unprecedented.
            </p>
            <p>
              You could help establish the first interstellar medical system. Design the first alien-world transportation network. 
              Write the first history book of a new civilization. The possibilities are limitless because nothing has been done yet.
            </p>
          </div>
          <div className="reason-visual">
            <div className="orbital-system">
              <div className="orbit orbit-1">
                <div className="orbit-planet orbit-planet-1"></div>
              </div>
              <div className="orbit orbit-2">
                <div className="orbit-planet orbit-planet-2"></div>
              </div>
              <div className="orbit orbit-3">
                <div className="orbit-planet orbit-planet-3"></div>
              </div>
              <div className="center-star"></div>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="quote-section">
          <p className="quote-text">"We are all in the gutter, but some of us are looking at the stars."</p>
          <p className="quote-author">— Oscar Wilde</p>
        </div>

        {/* Reason 3: The Freedom to Start Again */}
        <div className="reason-section">
          <div className="reason-content">
            <h2>The Freedom to Start Again</h2>
            <p>
              There's something profound about beginning fresh. On Wolf 1061c, your past doesn't define you—your contributions do. 
              On Gliese 667 Cc, under red dwarf light, colonists are creating new forms of art, new ways of thinking, 
              new approaches to old problems.
            </p>
            <p>
              These colonies are writing their own rules, their own cultures, their own futures. You can be part of that authorship. 
              Help decide what matters. Help build the values that will guide these worlds for generations.
            </p>
            <p>
              It's not running away—it's running toward. Toward possibility. Toward purpose. 
              Toward being part of humanity's next great story.
            </p>
          </div>
          <div className="reason-visual">
            <div className="animated-planets">
              <svg width="100%" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="planet1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
                    <stop offset="100%" stopColor="#1e3a8a" stopOpacity="1" />
                  </radialGradient>
                  <radialGradient id="planet2">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0e7490" stopOpacity="1" />
                  </radialGradient>
                  <radialGradient id="planet3">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="1" />
                    <stop offset="100%" stopColor="#5b21b6" stopOpacity="1" />
                  </radialGradient>
                  <filter id="planetGlow">
                    <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Large central planet */}
                <circle cx="200" cy="200" r="80" fill="url(#planet1)" filter="url(#planetGlow)" opacity="0.9">
                  <animate attributeName="r" values="80;85;80" dur="4s" repeatCount="indefinite"/>
                </circle>
                <circle cx="180" cy="180" r="20" fill="rgba(255,255,255,0.3)"/>
                <circle cx="210" cy="220" r="15" fill="rgba(255,255,255,0.2)"/>
                
                {/* Smaller orbiting planets */}
                <circle cx="100" cy="100" r="40" fill="url(#planet2)" filter="url(#planetGlow)" opacity="0.8">
                  <animate attributeName="cx" values="100;105;100" dur="5s" repeatCount="indefinite"/>
                  <animate attributeName="cy" values="100;95;100" dur="5s" repeatCount="indefinite"/>
                </circle>
                
                <circle cx="320" cy="280" r="35" fill="url(#planet3)" filter="url(#planetGlow)" opacity="0.8">
                  <animate attributeName="cx" values="320;315;320" dur="6s" repeatCount="indefinite"/>
                  <animate attributeName="cy" values="280;285;280" dur="6s" repeatCount="indefinite"/>
                </circle>
                
                {/* Stars */}
                <circle cx="50" cy="50" r="2" fill="#fff" opacity="0.8"/>
                <circle cx="350" cy="80" r="2" fill="#fff" opacity="0.6"/>
                <circle cx="370" cy="350" r="2" fill="#fff" opacity="0.7"/>
                <circle cx="80" cy="350" r="2" fill="#fff" opacity="0.9"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="cta-section">
          <h2 className="cta-title">Your Next Dot Awaits</h2>
          <p className="cta-text">Seven worlds ready now. Five more coming soon. Endless possibilities. One incredible journey. Which dot will you choose?</p>
          <button className="cta-button" onClick={() => navigate('/search')}>
            Explore Destinations →
          </button>
        </div>

        {/* Final Thought */}
        <div className="quote-section">
          <p className="quote-text">"The Earth is the cradle of humanity, but one cannot live in a cradle forever."</p>
          <p className="quote-author">— Konstantin Tsiolkovsky, Father of Astronautics</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default WhyGoPage;