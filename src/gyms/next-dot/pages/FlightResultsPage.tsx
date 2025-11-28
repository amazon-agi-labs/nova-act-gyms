import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { generateFlights, sortFlights, getDestinationById, formatPrice, formatDate, formatTime } from '../services/flightService';
import { saveSelectedFlight } from '../utils/storage';
import type { Flight, SearchCriteria } from '../types';
import '../styles/flight-results.css';

const FlightResultsPage: React.FC = () => {
  const navigate = useNextDotNavigate();
  const [searchParams] = useSearchParams();
  
  const [loading, setLoading] = useState(true);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [sortBy, setSortBy] = useState('price-low');
  
  // Use useMemo to prevent searchCriteria from being recreated on every render
  const searchCriteria: SearchCriteria = useMemo(() => ({
    origin: searchParams.get('origin') || '',
    destination: searchParams.get('destination') || '',
    date: searchParams.get('date') || ''
  }), [searchParams]);

  const destination = getDestinationById(searchCriteria.destination);

  useEffect(() => {
    if (!searchCriteria.origin || !searchCriteria.destination || !searchCriteria.date) {
      navigate('/search');
      return;
    }

    // Check if destination is bookable
    if (!destination || destination.transitYears >= 60) {
      navigate('/search');
      return;
    }

    // Reset loading state
    setLoading(true);

    // Simulate 3-5 second loading
    const loadingTime = Math.random() * 2000 + 3000; // 3-5 seconds
    
    const timeoutId = setTimeout(() => {
      const generatedFlights = generateFlights(searchCriteria);
      const sortedFlights = sortFlights(generatedFlights, 'price-low'); // Use default sort initially
      setFlights(sortedFlights);
      setLoading(false);
    }, loadingTime);

    // Cleanup timeout if component unmounts or effect runs again
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchCriteria.origin, searchCriteria.destination, searchCriteria.date]);

  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy);
    const sortedFlights = sortFlights(flights, newSortBy);
    setFlights(sortedFlights);
  };

  const handleFlightSelect = (flight: Flight, cabinType: string) => {
    const price = flight.price[cabinType as keyof typeof flight.price];
    saveSelectedFlight(flight, cabinType, price);
    navigate('/booking/step/1');
  };

  if (loading) {
    return (
      <div>
        <Header />
        <div className="container" style={{ paddingTop: '120px' }}>
          <div className="loading-container" role="status" aria-live="polite" aria-busy="true">
            <div className="loading-spinner-large" aria-hidden="true"></div>
            <h2 className="loading-title">Searching the cosmos...</h2>
            <p className="loading-subtitle">Finding the best routes to {destination?.name}</p>
            <div className="loading-dots" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="sr-only">Loading flight results, please wait</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      
      <div className="container" style={{ paddingTop: '120px' }}>
        {/* Search Summary */}
        <div className="search-summary panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="summary-info">
            <div className="summary-title">{destination?.name}</div>
            <div className="summary-details">
              From {searchCriteria.origin === 'sf-agi-lab' ? 'San Francisco AGI Lab' : 'Boston AGI Lab'} → {destination?.name}<br />
              Departing {formatDate(searchCriteria.date)}
            </div>
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={() => navigate('/search')}
            style={{ flexShrink: 0, width: 'auto', minWidth: '160px' }}
          >
            Modify Search
          </button>
        </div>

        {/* Results Header */}
        <div className="results-header">
          <div className="results-count" role="status" aria-live="polite">
            {flights.length} flight{flights.length !== 1 ? 's' : ''} found
          </div>
          <div className="sort-controls">
            <span className="sort-label">Sort by:</span>
            <select 
              className="sort-select" 
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="departure">Departure Time</option>
              <option value="carrier">Carrier Name</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Flight List */}
        <div className="flight-list">
          {flights.length === 0 ? (
            <div className="no-results panel">
              <div className="no-results-icon">🚀</div>
              <h2>No Flights Found</h2>
              <p>We couldn't find any flights matching your search criteria.<br />
                 Try selecting a different date or time.</p>
              <button className="btn btn-primary" onClick={() => navigate('/search')}>
                Modify Search
              </button>
            </div>
          ) : (
            flights.map((flight) => (
              <div key={flight.id} className="flight-card panel">
                <div className="flight-header">
                  <div className="carrier-info">
                    <div className="carrier-logo">{flight.carrierName.split(' ').map(w => w[0]).join('')}</div>
                    <div className="carrier-details">
                      <div className="carrier-name">{flight.carrierName}</div>
                      <div className="flight-number">Flight {flight.flightNumber} • {flight.shipName}</div>
                    </div>
                  </div>
                  <div className="rating-badge">★ {flight.rating} • {flight.arrivalRate}% arrival</div>
                </div>

                <div className="flight-content">
                  {/* Left Column: Times and Ship Info */}
                  <div className="flight-left">
                    <div className="flight-times">
                      <div className="time-row">
                        <span className="departure-time">{formatTime(flight.departureTime)}</span>
                        <span className="duration">{flight.transitYears}y {flight.transitDaysSubjective}d</span>
                        <span className="arrival-time">Local Time</span>
                      </div>
                      <div className="location-row">
                        <span className="departure-location">
                          {searchCriteria.origin === 'sf-agi-lab' ? 'San Francisco AGI Lab' : 'Boston AGI Lab'}
                        </span>
                        <span className="route-type">Direct • {flight.transitDaysSubjective}d subjective</span>
                        <span className="arrival-location">
                          {flight.destinationName}
                        </span>
                      </div>
                    </div>
                    <div className="ship-info">
                      <div className="ship-class">{flight.shipClass}</div>
                    </div>
                  </div>

                  {/* Right Column: Pricing Options */}
                  <div className="flight-right">
                    <div className="cabin-pricing">
                      <div className="cabin-option" onClick={() => handleFlightSelect(flight, 'economy')}>
                        <div className="cabin-info">
                          <span className="cabin-name">Economy</span>
                          <span className={`seats-left ${flight.availability.economy < 10 ? 'seats-low' : ''}`}>
                            {flight.availability.economy} left
                          </span>
                        </div>
                        <div className="cabin-price">{formatPrice(flight.price.economy)}</div>
                        <button className="select-btn">Select</button>
                      </div>

                      <div className="cabin-option" onClick={() => handleFlightSelect(flight, 'premium')}>
                        <div className="cabin-info">
                          <span className="cabin-name">Premium</span>
                          <span className={`seats-left ${flight.availability.premium < 5 ? 'seats-low' : ''}`}>
                            {flight.availability.premium} left
                          </span>
                        </div>
                        <div className="cabin-price">{formatPrice(flight.price.premium)}</div>
                        <button className="select-btn">Select</button>
                      </div>

                      <div className="cabin-option" onClick={() => handleFlightSelect(flight, 'family')}>
                        <div className="cabin-info">
                          <span className="cabin-name">Family</span>
                          <span className={`seats-left ${flight.availability.family < 3 ? 'seats-low' : ''}`}>
                            {flight.availability.family} left
                          </span>
                        </div>
                        <div className="cabin-price">{formatPrice(flight.price.family)}</div>
                        <button className="select-btn">Select</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FlightResultsPage;