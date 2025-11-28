import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { getBookableDestinations, getComingSoonDestinations } from '../services/flightService';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import '../styles/homepage.css';

const HomePage: React.FC = () => {
  const navigate = useNextDotNavigate();
  const destinations = getBookableDestinations();
  const comingSoonDestinations = getComingSoonDestinations();

  const handleExploreDestinations = () => {
    const element = document.querySelector('#destinations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTravel = () => {
    navigate('/search');
  };

  const handleDestinationSelect = (destinationId: string) => {
    navigate(`/destination/${destinationId}`);
  };

  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title text-gradient-purple">Beyond the Pale Blue Dot</h1>
          <p className="hero-subtitle">Book your passage to humanity's next chapter. Direct routes to 7 certified terrestrial exoplanets.</p>
          
          <div className="hero-ctas">
            <button className="btn btn-primary hero-cta" onClick={handleExploreDestinations}>
              Explore Destinations
            </button>
            <button className="btn btn-secondary hero-cta" onClick={handleBookTravel}>
              Book Now
            </button>
          </div>

          <div className="trust-banner panel">
            <p>Over 2.4 million travelers • ISO-certified cryosleep • 99.7% arrival rate</p>
          </div>
        </div>

        <div className="scroll-indicator bounce">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="destinations" id="destinations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title text-gradient">Choose Your World</h2>
            <p className="section-subtitle">Seven worlds ready for travel. Five more in development. Each unique. Each real. Each waiting.</p>
          </div>

          {/* Bookable Destinations */}
          <div className="destinations-grid">
            {destinations.slice(0, 6).map((destination) => (
              <div 
                key={destination.id} 
                className="card destination-card card-hover"
                onClick={() => handleDestinationSelect(destination.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDestinationSelect(destination.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${destination.name} - ${destination.tagline}`}
              >
                <div className="dest-header">
                  <div>
                    <div className="dest-name">{destination.name}</div>
                    <div className="dest-tagline">{destination.tagline}</div>
                  </div>
                  <div className="dest-price">
                    <div className="price-label">Starting from</div>
                    <div className="price-amount">¢ {(destination.baseFare / 1000).toFixed(0)}K</div>
                  </div>
                </div>

                <div className="dest-stats">
                  <div className="stat">
                    <div className="stat-label">Distance</div>
                    <div className="stat-value">{destination.distance}</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Travel Time</div>
                    <div className="stat-value">{destination.transitYears} yrs / {destination.transitDays} days</div>
                  </div>
                </div>

                <p className="dest-highlight">{destination.climate} climate, {destination.gravity} gravity</p>

                <div className="dest-footer">
                  <button className="btn btn-small">View Details →</button>
                  <div className="fuel-note">{destination.fuelNote}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Destinations */}
          {comingSoonDestinations.length > 0 && (
            <>
              <div className="section-header" style={{ marginTop: '4rem' }}>
                <h3 className="section-subtitle text-gradient">Future Destinations - Coming Soon</h3>
                <p style={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '1rem' }}>
                  Advanced propulsion technology in development for these distant worlds
                </p>
              </div>
              
              <div className="destinations-grid">
                {comingSoonDestinations.slice(0, 3).map((destination) => (
                  <div 
                    key={destination.id} 
                    className="card destination-card coming-soon-card"
                    onClick={() => handleDestinationSelect(destination.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleDestinationSelect(destination.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`View details for ${destination.name} - Coming soon`}
                  >
                    <div className="dest-header">
                      <div>
                        <div className="dest-name">{destination.name}</div>
                        <div className="dest-tagline">{destination.tagline}</div>
                      </div>
                      <div className="dest-price">
                        <div className="price-label">Estimated from</div>
                        <div className="price-amount">¢ {(destination.baseFare / 1000).toFixed(0)}K</div>
                      </div>
                    </div>

                    <div className="dest-stats">
                      <div className="stat">
                        <div className="stat-label">Distance</div>
                        <div className="stat-value">{destination.distance}</div>
                      </div>
                      <div className="stat">
                        <div className="stat-label">Travel Time</div>
                        <div className="stat-value">{destination.transitYears} yrs / {destination.transitDays} days</div>
                      </div>
                    </div>

                    <p className="dest-highlight">{destination.climate} climate, {destination.gravity} gravity</p>

                    <div className="dest-footer">
                      <button className="btn btn-coming-soon" disabled>
                        Coming Soon
                      </button>
                      <div className="fuel-note">{destination.fuelNote}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;