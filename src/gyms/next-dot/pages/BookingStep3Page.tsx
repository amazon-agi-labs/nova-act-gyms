import React, { useState, useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Footer from '../components/layout/Footer';
import JourneySummary from '../components/booking/JourneySummary';
import { getJourneySummary } from '../utils/storage';
import { logError } from '../../../shared/utils/logger';
import '../styles/booking-step3.css';

interface CabinOption {
  id: string;
  name: string;
  price: number;
  note?: string;
  features: string[];
}

interface CabinData {
  selectedCabin: string;
  price: number;
  name: string;
}

const BookingStep3Page: React.FC = () => {
  const navigate = useNextDotNavigate();
  
  const [selectedCabin, setSelectedCabin] = useState<string>('economy');
  const [errors, setErrors] = useState<string[]>([]);
  const [journeyData, setJourneyData] = useState(getJourneySummary());

  const cabinOptions: CabinOption[] = [
    {
      id: 'economy',
      name: 'Economy Pod',
      price: 847000,
      features: [
        'Standard cryogenic suspension',
        '45kg cargo allowance',
        'Basic awakening amenities',
        'Group orientation session',
        '99.7% arrival rate'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Pod',
      price: 1270500,
      features: [
        'Expedited awakening cycle',
        '90kg cargo allowance',
        'Private orientation suite',
        'Memory stabilization therapy',
        '99.8% arrival rate'
      ]
    },
    {
      id: 'family',
      name: 'Family Cluster',
      price: 1016400,
      note: 'per person (4 max)',
      features: [
        'Adjacent pod arrangement',
        'Synchronized awakening',
        '180kg shared cargo',
        'Family orientation program',
        '99.7% arrival rate'
      ]
    }
  ];

  // Load saved data on component mount
  useEffect(() => {
    // Update journey data
    const updatedJourneyData = getJourneySummary();
    setJourneyData(updatedJourneyData);
    
    const saved = localStorage.getItem('nextdotBookingStep3');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setSelectedCabin(data.cabin || 'economy');
      } catch (error) {
        logError('Error loading saved data', error);
      }
    }
  }, []);

  const handleCabinSelect = (cabinId: string) => {
    setSelectedCabin(cabinId);
    setErrors([]);
  };

  const getSelectedCabinData = (): CabinOption => {
    return cabinOptions.find(cabin => cabin.id === selectedCabin) || cabinOptions[0];
  };

  const saveFormData = () => {
    const selectedCabinData = getSelectedCabinData();
    const data: CabinData = {
      selectedCabin: selectedCabin,
      price: selectedCabinData.price,
      name: selectedCabinData.name
    };
    localStorage.setItem('nextdotBookingStep3', JSON.stringify(data));
  };

  const validateForm = (): string[] => {
    const newErrors: string[] = [];
    if (!selectedCabin) newErrors.push('Please select a cabin class');
    return newErrors;
  };

  const handleContinue = () => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save form data
    saveFormData();
    
    // Navigate to step 4
    navigate('/booking/step/4');
  };

  const handleBack = () => {
    saveFormData();
    navigate('/booking/step/2');
  };

  const formatPrice = (price: number): string => {
    return '¢ ' + price.toLocaleString();
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="container">
          <div className="progress-steps">
            <div className="progress-line">
              <div className="progress-line-fill" style={{ width: '60%' }}></div>
            </div>
            
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Details</div>
            </div>
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Medical</div>
            </div>
            <div className="step active">
              <div className="step-circle">3</div>
              <div className="step-label">Cabin</div>
            </div>
            <div className="step">
              <div className="step-circle">4</div>
              <div className="step-label">Cargo</div>
            </div>
            <div className="step">
              <div className="step-circle">5</div>
              <div className="step-label">Payment</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="booking-layout">
          <div className="form-content">
            <div className="form-section">
              <h2 className="section-title">Choose Your Cabin Class</h2>
              <p className="section-subtitle">Your home for the journey. All options include full cryogenic suspension and emergency protocols.</p>

              <div className="cabin-options">
                {cabinOptions.map((cabin) => (
                  <div
                    key={cabin.id}
                    className={`cabin-card ${selectedCabin === cabin.id ? 'selected' : ''}`}
                    onClick={() => handleCabinSelect(cabin.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCabinSelect(cabin.id);
                      }
                    }}
                    role="radio"
                    tabIndex={0}
                    aria-checked={selectedCabin === cabin.id}
                    aria-label={`${cabin.name} - ${(cabin.price / 1000).toFixed(0)}K credits`}
                  >
                    <div className="cabin-name">{cabin.name}</div>
                    <div className="cabin-price">{formatPrice(cabin.price)}</div>
                    {cabin.note && <div className="cabin-note">{cabin.note}</div>}
                    <ul className="cabin-features">
                      {cabin.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {errors.length > 0 && (
                <div className="error-panel">
                  <div className="error-icon">🚀</div>
                  <div className="error-content">
                    <div className="error-title">Please select a cabin class</div>
                    {errors.map((error, index) => (
                      <div key={index} className="error-message">
                        {error}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="info-box">
                <p><strong>All cabin classes include:</strong> Pre-flight medical screening, cryogenic suspension with life support, awakening protocol and orientation, emergency revival insurance, and safe arrival guarantee.</p>
              </div>
            </div>
          </div>

          <div className="sidebar-container">
            <JourneySummary
              destination={journeyData.destination}
              departure={journeyData.departure}
              arrival={journeyData.arrival}
              transitTime={journeyData.transitTime}
              ship={journeyData.ship}
              cabinType={getSelectedCabinData().name}
              basePrice={getSelectedCabinData().price}
            />

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleBack}>
                ← Back
              </button>
              <button className="btn btn-primary" onClick={handleContinue}>
                Continue to Cargo →
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingStep3Page;