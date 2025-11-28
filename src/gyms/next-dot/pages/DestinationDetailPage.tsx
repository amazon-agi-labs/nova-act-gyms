import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import { sanitizeInput } from '../../../shared/utils/validation';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { getDestinationById, isDestinationBookable } from '../services/flightService';
import '../styles/destination-detail.css';

const DestinationDetailPage: React.FC = () => {
  const { destinationId } = useParams<{ destinationId: string }>();
  const navigate = useNextDotNavigate();
  
  // Sanitize URL parameter
  const sanitizedId = destinationId ? sanitizeInput(destinationId) : null;
  const destination = sanitizedId ? getDestinationById(sanitizedId) : null;
  const isBookable = sanitizedId ? isDestinationBookable(sanitizedId) : false;

  // Scroll to top when component mounts or destination changes
  useEffect(() => {
    // Force scroll to top with multiple methods
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    // Immediate scroll
    scrollToTop();
    
    // Backup scroll after a brief delay
    setTimeout(scrollToTop, 50);
  }, [destinationId]);

  // Set CSS custom properties for planet colors
  useEffect(() => {
    if (destination?.colors) {
      const root = document.documentElement;
      root.style.setProperty('--planet-primary', destination.colors.primary);
      root.style.setProperty('--planet-secondary', destination.colors.secondary);
      root.style.setProperty('--planet-accent', destination.colors.accent);
    } else {
      // Fallback colors
      const root = document.documentElement;
      root.style.setProperty('--planet-primary', '#dc2626');
      root.style.setProperty('--planet-secondary', '#ea580c');
      root.style.setProperty('--planet-accent', '#f87171');
    }
    
    return () => {
      // Clean up on unmount
      const root = document.documentElement;
      root.style.removeProperty('--planet-primary');
      root.style.removeProperty('--planet-secondary');
      root.style.removeProperty('--planet-accent');
    };
  }, [destination]);

  if (!destination) {
    return (
      <div>
        <Header />
        <div className="container" style={{ paddingTop: '120px' }}>
          <div className="error-panel">
            <h1>Destination Not Found</h1>
            <p>The destination you're looking for doesn't exist.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleBookDeparture = () => {
    if (isBookable) {
      navigate(`/search?destination=${destination.id}`);
    }
  };

  return (
    <div className="destination-page">
      <Header />
      
      {/* Hero Section */}
      <section className="destination-hero-section">
        <div className="hero-gradient-overlay"></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="distance-label">{destination.distance} FROM EARTH</div>
              <h1 className="hero-title">{destination.name}</h1>
              <p className="hero-tagline">{destination.tagline}</p>
              <p className="hero-description">{destination.description || 'A fascinating world awaiting exploration.'}</p>
              
              <div className="hero-tags">
                {isBookable ? (
                  <span className="tag available">ESTABLISHED COLONY</span>
                ) : (
                  <span className="tag coming-soon">COMING SOON</span>
                )}
                <span className="tag">{destination.climate.toUpperCase()} ZONES</span>
                {destination.radiation && (
                  <span className={`tag ${destination.radiation === 'Low' || destination.radiation === 'Very Low' ? '' : 'warning'}`}>
                    {destination.radiation.toUpperCase()} RADIATION
                  </span>
                )}
              </div>
              
              <div className="hero-stats-card">
                <div className="stat-row">
                  <div className="stat-item">
                    <div className="stat-label">TRAVEL TIME</div>
                    <div className="stat-value">{destination.transitYears} years</div>
                    <div className="stat-note">{destination.transitDays} days subjective</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-label">STARTING FROM</div>
                    <div className="stat-value planet-color">¢ {(destination.baseFare / 1000).toFixed(0)}K</div>
                    <div className="stat-note">Economy class</div>
                  </div>
                </div>
              </div>
              
              <div className="hero-actions">
                {isBookable ? (
                  <button className="btn-hero-primary" onClick={handleBookDeparture}>
                    BOOK DEPARTURE
                  </button>
                ) : (
                  <button className="btn-hero-disabled" disabled>
                    TECHNOLOGY IN DEVELOPMENT
                  </button>
                )}
                <button className="btn-hero-secondary" onClick={() => navigate('/search')}>
                  COMPARE FLIGHTS
                </button>
              </div>
            </div>
            
            <div className="hero-planet">
              <div className="planet-visualization">
                <div className="planet-orb-themed"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="quick-stats-section">
        <div className="container">
          <div className="stats-card">
            <div className="stats-grid">
              <div className="quick-stat">
                <div className="quick-stat-value planet-color">{destination.mass || '1.0×'}</div>
                <div className="quick-stat-label">EARTH MASS</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value planet-color">{destination.orbitalPeriod || 'Unknown'}</div>
                <div className="quick-stat-label">ORBITAL PERIOD</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value planet-color">{destination.population || '0'}</div>
                <div className="quick-stat-label">COLONISTS</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value planet-color">{destination.avgTemp || 'Unknown'}</div>
                <div className="quick-stat-label">AVG TEMP</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value planet-color">{destination.gravity}</div>
                <div className="quick-stat-label">SURFACE GRAVITY</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Information */}
      <section className="details-section">
        <div className="container">
          <h2 className="section-title">PLANETARY PROFILE</h2>
          
          <div className="details-grid">
            {/* Environment */}
            <div className="detail-card">
              <h3 className="detail-title planet-color">ENVIRONMENT</h3>
              
              <div className="stat-bars">
                <div className="stat-bar-item">
                  <div className="stat-bar-header">
                    <span>Gravity</span>
                    <span className="stat-bar-value">{destination.gravity} {parseFloat(destination.gravity) > 1 ? '(Heavy)' : parseFloat(destination.gravity) < 1 ? '(Light)' : '(Comfortable)'}</span>
                  </div>
                  <div className="stat-bar">
                    <div className="stat-bar-fill" style={{ width: `${Math.min(parseFloat(destination.gravity) * 50, 100)}%` }}></div>
                  </div>
                </div>
                
                {destination.atmosphere && (
                  <div className="stat-bar-item">
                    <div className="stat-bar-header">
                      <span>Atmosphere Pressure</span>
                      <span className="stat-bar-value">{destination.atmosphere}</span>
                    </div>
                    <div className="stat-bar">
                      <div className="stat-bar-fill" style={{ width: `${parseFloat(destination.atmosphere) * 100}%` }}></div>
                    </div>
                  </div>
                )}
                
                {destination.oxygen && (
                  <div className="stat-bar-item">
                    <div className="stat-bar-header">
                      <span>Oxygen Content</span>
                      <span className="stat-bar-value">{destination.oxygen} {parseInt(destination.oxygen) > 15 ? '(Breathable)' : '(Supplemental req.)'}</span>
                    </div>
                    <div className="stat-bar">
                      <div className="stat-bar-fill" style={{ width: `${parseInt(destination.oxygen) * 4}%` }}></div>
                    </div>
                  </div>
                )}
                
                {destination.radiation && (
                  <div className="stat-bar-item">
                    <div className="stat-bar-header">
                      <span>Radiation Level</span>
                      <span className={`stat-bar-value ${destination.radiation === 'High' ? 'warning' : ''}`}>
                        {destination.radiation} {destination.radiation === 'High' ? '(Shielding req.)' : '(Safe)'}
                      </span>
                    </div>
                    <div className="stat-bar">
                      <div className="stat-bar-fill" style={{ 
                        width: destination.radiation === 'Very Low' ? '20%' : 
                              destination.radiation === 'Low' ? '40%' : 
                              destination.radiation === 'Moderate' ? '65%' : '90%',
                        background: destination.radiation === 'High' ? 'linear-gradient(90deg, var(--warning-amber), #dc2626)' : undefined
                      }}></div>
                    </div>
                  </div>
                )}
                
                {destination.water && (
                  <div className="stat-bar-item">
                    <div className="stat-bar-header">
                      <span>Water Availability</span>
                      <span className="stat-bar-value">{destination.water}</span>
                    </div>
                    <div className="stat-bar">
                      <div className="stat-bar-fill" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                )}
              </div>
              
              {!isBookable && (
                <div className="warning-note">
                  <span className="warning-icon">⚠️</span>
                  <span className="planet-color">Note:</span> This destination requires advanced propulsion technology 
                  currently in development. Estimated availability: 2190s.
                </div>
              )}
            </div>
            
            {/* Colony Information */}
            <div className="detail-card">
              <h3 className="detail-title planet-color">COLONY LIFE</h3>
              
              <div className="colony-info">
                <div className="info-item">
                  <h4>Population & Settlement</h4>
                  <p>
                    {destination.population === '0' || destination.population?.includes('Coming Soon') 
                      ? 'No permanent settlements yet. Research stations and automated systems prepare for future colonization.'
                      : `${destination.population} colonists across multiple settlements. Established infrastructure supports growing communities.`
                    }
                  </p>
                </div>
                
                <div className="info-item">
                  <h4>Climate & Conditions</h4>
                  <p>
                    {destination.climate} climate with average temperatures of {destination.avgTemp || 'variable'}. 
                    {destination.gravity && ` Gravity is ${destination.gravity}, ${
                      parseFloat(destination.gravity) > 1.2 ? 'requiring physical conditioning' :
                      parseFloat(destination.gravity) < 0.8 ? 'allowing enhanced mobility' : 'similar to Earth conditions'
                    }.`}
                  </p>
                </div>
                
                {destination.features && destination.features.length > 0 && (
                  <div className="info-item">
                    <h4>Unique Features</h4>
                    <ul className="feature-list">
                      {destination.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Make History?</h2>
            <p className="cta-text">Join the pioneers who are building humanity's future among the stars.</p>
            
            {isBookable ? (
              <button className="btn-cta-primary" onClick={handleBookDeparture}>
                BOOK DEPARTURE TO {destination.name.toUpperCase()} →
              </button>
            ) : (
              <div className="cta-coming-soon">
                <button className="btn-cta-disabled" disabled>
                  TECHNOLOGY IN DEVELOPMENT
                </button>
                <p className="cta-note">
                  Flights to {destination.name} will be available once our long-range 
                  propulsion technology is ready for journeys of this distance.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="nav-section">
        <div className="container">
          <div className="nav-buttons">
            <button className="btn-nav" onClick={() => navigate('/')}>
              ← BACK TO DESTINATIONS
            </button>
            <button className="btn-nav" onClick={() => navigate('/search')}>
              EXPLORE OTHER WORLDS
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DestinationDetailPage;