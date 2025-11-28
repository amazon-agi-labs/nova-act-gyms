import React, { useState, useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Footer from '../components/layout/Footer';
import JourneySummary from '../components/booking/JourneySummary';
import { getJourneySummary } from '../utils/storage';
import { logError } from '../../../shared/utils/logger';
import '../styles/booking-step2.css';

interface MedicalData {
  previousTravel: string;
  implants: string;
}

const BookingStep2Page: React.FC = () => {
  const navigate = useNextDotNavigate();
  
  const [formData, setFormData] = useState<MedicalData>({
    previousTravel: 'no',
    implants: 'no'
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [journeyData, setJourneyData] = useState(getJourneySummary());

  // Load saved data on component mount
  useEffect(() => {
    // Update journey data
    const updatedJourneyData = getJourneySummary();
    setJourneyData(updatedJourneyData);
    const saved = localStorage.getItem('nextdotBookingStep2');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...data }));
      } catch (error) {
        logError('Error loading saved data', error);
      }
    }
  }, []);

  const handleRadioChange = (field: keyof MedicalData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]);
  };

  const validateForm = (): string[] => {
    const newErrors: string[] = [];
    
    if (!formData.previousTravel) newErrors.push('Please indicate if you have traveled interstellar before');
    if (!formData.implants) newErrors.push('Please indicate if you have metal implants or augmentations');

    return newErrors;
  };

  const saveFormData = () => {
    localStorage.setItem('nextdotBookingStep2', JSON.stringify(formData));
  };

  const handleContinue = () => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save form data
    saveFormData();
    
    // Navigate to step 3
    navigate('/booking/step/3');
  };

  const handleBack = () => {
    saveFormData();
    navigate('/booking/step/1');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="container">
          <div className="progress-steps">
            <div className="progress-line">
              <div className="progress-line-fill" style={{ width: '40%' }}></div>
            </div>
            
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Details</div>
            </div>
            <div className="step active">
              <div className="step-circle">2</div>
              <div className="step-label">Medical</div>
            </div>
            <div className="step">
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
              <h2 className="section-title">Let's confirm you're ready for the journey</h2>
              <p className="section-subtitle">These questions help us identify any immediate medical concerns. Final clearance occurs 72 hours before departure.</p>

              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-field">
                  <label className="form-label required">Have you traveled interstellar before?</label>
                  <div className="radio-field">
                    <input 
                      type="radio" 
                      name="previousTravel" 
                      id="travelYes" 
                      value="yes"
                      checked={formData.previousTravel === 'yes'}
                      onChange={(e) => handleRadioChange('previousTravel', e.target.value)}
                    />
                    <label htmlFor="travelYes">Yes, I have experience with interstellar travel and cryosleep</label>
                  </div>
                  <div className="radio-field">
                    <input 
                      type="radio" 
                      name="previousTravel" 
                      id="travelNo" 
                      value="no"
                      checked={formData.previousTravel === 'no'}
                      onChange={(e) => handleRadioChange('previousTravel', e.target.value)}
                    />
                    <label htmlFor="travelNo">No, this is my first interstellar journey</label>
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label required">Do you have any metal implants or augmentations?</label>
                  <div className="radio-field">
                    <input 
                      type="radio" 
                      name="implants" 
                      id="implantsYes" 
                      value="yes"
                      checked={formData.implants === 'yes'}
                      onChange={(e) => handleRadioChange('implants', e.target.value)}
                    />
                    <label htmlFor="implantsYes">Yes</label>
                  </div>
                  <div className="radio-field">
                    <input 
                      type="radio" 
                      name="implants" 
                      id="implantsNo" 
                      value="no"
                      checked={formData.implants === 'no'}
                      onChange={(e) => handleRadioChange('implants', e.target.value)}
                    />
                    <label htmlFor="implantsNo">No metal implants or augmentations</label>
                  </div>

                </div>





                {errors.length > 0 && (
                  <div className="error-panel">
                    <div className="error-icon">🚀</div>
                    <div className="error-content">
                      <div className="error-title">Please complete all required fields</div>
                      {errors.map((error, index) => (
                        <div key={index} className="error-message">
                          {error}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="warning-box">
                  <p><strong>Important:</strong> These questions are for initial screening only. All travelers must pass a comprehensive medical examination 72 hours before departure. Certain conditions may require additional evaluation or may be disqualifying.</p>
                </div>
              </form>
            </div>
          </div>

          <div className="sidebar-container">
            <JourneySummary
              destination={journeyData.destination}
              departure={journeyData.departure}
              arrival={journeyData.arrival}
              transitTime={journeyData.transitTime}
              ship={journeyData.ship}
              cabinType={journeyData.cabinType}
              basePrice={journeyData.basePrice}
            />

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleBack}>
                ← Back
              </button>
              <button className="btn btn-primary" onClick={handleContinue}>
                Continue to Cabin Selection →
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingStep2Page;