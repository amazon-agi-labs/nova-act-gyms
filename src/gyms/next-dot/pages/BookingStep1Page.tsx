import React, { useState, useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Footer from '../components/layout/Footer';
import StepDatePicker from '../components/ui/StepDatePicker';
import CustomDropdown from '../components/ui/CustomDropdown';
import JourneySummary from '../components/booking/JourneySummary';
import { getJourneySummary } from '../utils/storage';
import { parseLocalDate, formatDateToString } from '../utils/dateUtils';
import { logError } from '../../../shared/utils/logger';
import '../styles/booking-step1.css';
import '../styles/step-datepicker.css';

interface TravelerDetails {
  fullName: string;
  birthDate: string;
  emergencyName: string;
  emergencyRelation: string;
  emergencyPhone: string;
}

const BookingStep1Page: React.FC = () => {
  const navigate = useNextDotNavigate();
  
  const [formData, setFormData] = useState<TravelerDetails>({
    fullName: '',
    birthDate: '',
    emergencyName: '',
    emergencyRelation: '',
    emergencyPhone: ''
  });


  const [selectedBirthDate, setSelectedBirthDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [journeyData, setJourneyData] = useState(getJourneySummary());

  // Load saved data on component mount
  useEffect(() => {
    // Get journey data (will return fresh defaults if no stored data exists)
    const updatedJourneyData = getJourneySummary();
    setJourneyData(updatedJourneyData);
    
    const saved = localStorage.getItem('nextdotBookingStep1');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setFormData(prev => ({ ...prev, ...data }));
        // Restore birth date if it exists
        if (data.birthDate) {
          setSelectedBirthDate(parseLocalDate(data.birthDate));
        }
      } catch (error) {
        logError('Error loading saved data', error);
      }
    }
  }, []);

  const handleInputChange = (field: keyof TravelerDetails, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]); // Clear errors when user types
  };

  const handleBirthDateChange = (date: Date | null) => {
    setSelectedBirthDate(date);
    if (date) {
      const dateString = formatDateToString(date);
      setFormData(prev => ({ ...prev, birthDate: dateString }));
    } else {
      setFormData(prev => ({ ...prev, birthDate: '' }));
    }
    setErrors([]);
  };



  const validateForm = (): string[] => {
    const newErrors: string[] = [];
    
    if (!formData.fullName.trim()) newErrors.push('Full legal name is required');
    if (!formData.birthDate) newErrors.push('Date of birth is required');

    return newErrors;
  };

  const saveFormData = () => {
    localStorage.setItem('nextdotBookingStep1', JSON.stringify(formData));
  };

  const handleContinue = () => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save form data
    saveFormData();
    
    // Navigate to step 2
    navigate('/booking/step/2');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="container">
          <div className="progress-steps">
            <div className="progress-line">
              <div className="progress-line-fill" style={{ width: '20%' }}></div>
            </div>
            
            <div className="step active">
              <div className="step-circle">1</div>
              <div className="step-label">Details</div>
            </div>
            <div className="step">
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
              <h2 className="section-title">Traveler Info</h2>
              <p className="section-subtitle">Basic information for your journey.</p>

              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-grid">
                  <div className="form-field full-width">
                    <label className="form-label required" htmlFor="fullName">Full Legal Name</label>
                    <input 
                      id="fullName"
                      type="text" 
                      className="form-input" 
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="As it appears on Earth ID"
                      aria-required="true"
                      aria-invalid={errors.some(e => e.toLowerCase().includes('name'))}
                      aria-describedby={errors.some(e => e.toLowerCase().includes('name')) ? "fullName-error" : undefined}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label required" htmlFor="birthDate">Date of Birth</label>
                    <div id="birthDate" role="group" aria-required="true">
                      <StepDatePicker
                        selected={selectedBirthDate}
                        onChange={handleBirthDateChange}
                        placeholderText="Select your birth date..."
                        maxDate={new Date()}
                      />
                    </div>
                  </div>





                  <div className="form-field full-width">
                    <label className="form-label">Emergency Contact (Earth-based)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={formData.emergencyName}
                      onChange={(e) => handleInputChange('emergencyName', e.target.value)}
                      placeholder="Full name (optional)" 
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Relationship</label>
                    <CustomDropdown
                      value={formData.emergencyRelation}
                      onChange={(value) => handleInputChange('emergencyRelation', value)}
                      options={[
                        { value: 'spouse', label: 'Spouse' },
                        { value: 'parent', label: 'Parent' },
                        { value: 'sibling', label: 'Sibling' },
                        { value: 'child', label: 'Child' },
                        { value: 'friend', label: 'Friend' },
                        { value: 'other', label: 'Other' }
                      ]}
                      placeholder="Select relationship"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Contact Phone</label>
                    <input 
                      type="tel" 
                      className="form-input" 
                      value={formData.emergencyPhone}
                      onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                      placeholder="+1 (555) 000-0000 (optional)" 
                    />
                  </div>


                </div>

                {errors.length > 0 && (
                  <div className="error-panel" role="alert" aria-live="polite">
                    <div className="error-icon" aria-hidden="true">🚀</div>
                    <div className="error-content">
                      <div className="error-title">Please complete all required fields</div>
                      {errors.map((error, index) => (
                        <div key={index} id={`${error.toLowerCase().includes('name') ? 'fullName' : 'birthDate'}-error`} className="error-message">
                          {error}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="info-box">
                  <p><strong>Why we need this:</strong> Your basic information helps us prepare for your interstellar journey. Emergency contact details are optional but recommended for peace of mind during your voyage to the stars.</p>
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
              <button className="btn btn-primary" onClick={handleContinue}>
                Continue to Medical Clearance →
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingStep1Page;