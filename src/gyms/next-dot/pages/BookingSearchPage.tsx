import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import DatePicker from '../components/ui/DatePicker';
import CustomDropdown from '../components/ui/CustomDropdown';
import { getBookableDestinations, getComingSoonDestinations, validateSearchCriteria, isDestinationBookable } from '../services/flightService';
import { saveSearchCriteria } from '../utils/storage';
import { formatDateToString } from '../utils/dateUtils';
import type { SearchCriteria } from '../types';
import '../styles/booking-search.css';
import '../styles/datepicker.css';

const BookingSearchPage: React.FC = () => {
  const navigate = useNextDotNavigate();
  const [searchParams] = useSearchParams();
  const bookableDestinations = getBookableDestinations();
  const comingSoonDestinations = getComingSoonDestinations();
  const preselectedDestination = searchParams.get('destination');

  const [formData, setFormData] = useState<SearchCriteria>({
    origin: '',
    destination: preselectedDestination || '',
    date: ''
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  // Handle date change
  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    if (date) {
      const dateString = formatDateToString(date);
      setFormData(prev => ({ ...prev, date: dateString }));
    } else {
      setFormData(prev => ({ ...prev, date: '' }));
    }
    setErrors([]); // Clear errors when user selects date
  };

  const handleInputChange = (field: keyof SearchCriteria, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]); // Clear errors when user types
  };

  const handleDestinationCardClick = (destinationId: string) => {
    navigate(`/destination/${destinationId}`);
  };

  const handleQuickSelect = (e: React.MouseEvent, destinationId: string) => {
    e.stopPropagation();
    // Only allow selection of bookable destinations
    if (isDestinationBookable(destinationId)) {
      setFormData(prev => ({ ...prev, destination: destinationId }));
      // Scroll to top when destination is selected
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateSearchCriteria(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save search criteria and navigate to results
    saveSearchCriteria(formData);
    const params = new URLSearchParams({
      origin: formData.origin,
      destination: formData.destination,
      date: formData.date
    });
    navigate(`/results?${params.toString()}`);
  };



  return (
    <div>
      <Header />
      
      <div className="container" style={{ paddingTop: '120px' }}>
        {/* Search Section */}
        <div className="search-section panel">
          <h1 className="search-title text-gradient">Book Your Journey</h1>
          <p className="search-subtitle">Beyond the pale blue dot — Select your destination, date, and time</p>

          <form onSubmit={handleSubmit} className="search-form" noValidate>
            <div className="form-field">
              <label className="form-label">Origin</label>
              <CustomDropdown
                value={formData.origin}
                onChange={(value) => handleInputChange('origin', value)}
                options={[
                  { value: 'sf-agi-lab', label: 'San Francisco AGI Lab' },
                  { value: 'boston-agi-lab', label: 'Boston AGI Lab' }
                ]}
                placeholder="Choose Origin"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Destination</label>
              <CustomDropdown
                value={formData.destination}
                onChange={(value) => handleInputChange('destination', value)}
                options={bookableDestinations.map(dest => ({ value: dest.id, label: dest.name }))}
                placeholder="Choose Destination"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Departure Date</label>
              <DatePicker
                selected={selectedDate}
                onChange={handleDateChange}
                placeholderText="Select departure date..."
                minDate={new Date()}
                maxDate={new Date(new Date().setFullYear(new Date().getFullYear() + 2))}
              />
            </div>

            {errors.length > 0 && (
              <div className="error-panel">
                <div className="error-icon">🚀</div>
                <div className="error-content">
                  <div className="error-title">Please complete your search</div>
                  {errors.map((error, index) => (
                    <div key={index} className="error-message">
                      {error}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary search-button">
              Search Flights →
            </button>
          </form>
        </div>

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stat-card">
            <div className="stat-number">7</div>
            <div className="stat-label">Bookable Destinations</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5</div>
            <div className="stat-label">Coming Soon</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">99.7%</div>
            <div className="stat-label">Arrival Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">2.4M</div>
            <div className="stat-label">Travelers</div>
          </div>
        </div>

        {/* Featured Destinations */}
        <div className="featured-section">
          <h2 className="section-title text-gradient">Featured Destinations</h2>
          
          {/* Bookable Destinations */}
          <div className="destinations-grid">
            {bookableDestinations.map((destination) => (
              <div 
                key={destination.id} 
                className="card destination-card card-hover"
                onClick={() => handleDestinationCardClick(destination.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDestinationCardClick(destination.id);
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
                  <div className="dest-buttons">
                    <button 
                      className="btn btn-small btn-secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDestinationCardClick(destination.id);
                      }}
                    >
                      View Details
                    </button>
                    <button 
                      className="btn btn-small btn-primary"
                      onClick={(e) => handleQuickSelect(e, destination.id)}
                    >
                      Select Destination
                    </button>
                  </div>
                  <div className="fuel-note">{destination.fuelNote}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Destinations */}
          {comingSoonDestinations.length > 0 && (
            <>
              <h3 className="section-subtitle text-gradient" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
                Coming Soon - Future Destinations
              </h3>
              <div className="destinations-grid">
                {comingSoonDestinations.map((destination) => (
                  <div 
                    key={destination.id} 
                    className="card destination-card coming-soon-card"
                    role="article"
                    aria-label={`${destination.name} - Coming soon`}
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
      </div>

      <Footer />
    </div>
  );
};

export default BookingSearchPage;