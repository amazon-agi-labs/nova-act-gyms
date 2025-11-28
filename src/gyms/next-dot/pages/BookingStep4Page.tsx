import React, { useState, useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Footer from '../components/layout/Footer';
import JourneySummary from '../components/booking/JourneySummary';
import { getJourneySummary } from '../utils/storage';
import CustomDropdown from '../components/ui/CustomDropdown';
import { logError } from '../../../shared/utils/logger';
import { CARGO_PRICE_PER_10KG, CARGO_UNIT_SIZE, calculateCargoFee } from '../constants/pricing';
import '../styles/booking-step4.css';

interface CargoData {
  additionalCargo: number;
}

interface CabinData {
  selectedCabin: string;
  price: number;
  name: string;
}

const BookingStep4Page: React.FC = () => {
  const navigate = useNextDotNavigate();
  
  const [formData, setFormData] = useState<CargoData>({
    additionalCargo: 0
  });

  const [cabinData, setCabinData] = useState<CabinData>({
    selectedCabin: 'economy',
    price: 847000,
    name: 'Economy Pod'
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [journeyData, setJourneyData] = useState(getJourneySummary());

  const cargoAllowances = {
    economy: '45kg',
    premium: '90kg',
    family: '180kg (shared)'
  };

  const cargoOptions = [
    { kg: 0, price: 0, label: 'No additional cargo (0kg) - Included' },
    { kg: 10, price: CARGO_PRICE_PER_10KG, label: `+10kg - ¢ ${CARGO_PRICE_PER_10KG.toLocaleString()}` },
    { kg: 20, price: CARGO_PRICE_PER_10KG * 2, label: `+20kg - ¢ ${(CARGO_PRICE_PER_10KG * 2).toLocaleString()}` },
    { kg: 30, price: CARGO_PRICE_PER_10KG * 3, label: `+30kg - ¢ ${(CARGO_PRICE_PER_10KG * 3).toLocaleString()}` },
    { kg: 40, price: CARGO_PRICE_PER_10KG * 4, label: `+40kg - ¢ ${(CARGO_PRICE_PER_10KG * 4).toLocaleString()}` },
    { kg: 50, price: CARGO_PRICE_PER_10KG * 5, label: `+50kg - ¢ ${(CARGO_PRICE_PER_10KG * 5).toLocaleString()}` }
  ];

  // Load saved data on component mount
  useEffect(() => {
    // Update journey data
    const updatedJourneyData = getJourneySummary();
    setJourneyData(updatedJourneyData);
    
    // Load cabin data from step 3
    const savedCabin = localStorage.getItem('nextdotBookingStep3');
    if (savedCabin) {
      try {
        const data = JSON.parse(savedCabin);
        setCabinData({
          selectedCabin: data.selectedCabin || 'economy',
          price: data.price || 847000,
          name: data.name || 'Economy Pod'
        });
      } catch (error) {
        logError('Error loading cabin data', error);
      }
    }

    // Load cargo data from step 4
    const savedCargo = localStorage.getItem('nextdotBookingStep4');
    if (savedCargo) {
      try {
        const data = JSON.parse(savedCargo);
        setFormData(prev => ({ ...prev, ...data }));
      } catch (error) {
        logError('Error loading saved data', error);
      }
    }
  }, []);

  const handleCargoChange = (value: number) => {
    setFormData(prev => ({ ...prev, additionalCargo: value }));
    setErrors([]);
  };

  const getCargoFee = (): number => {
    return calculateCargoFee(formData.additionalCargo);
  };

  const getTotalCost = (): number => {
    return cabinData.price + getCargoFee();
  };

  const saveFormData = () => {
    localStorage.setItem('nextdotBookingStep4', JSON.stringify(formData));
  };

  const validateForm = (): string[] => {
    const newErrors: string[] = [];
    // Cargo selection is optional, so no validation needed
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
    
    // Navigate to step 5 (Payment)
    navigate('/booking/step/5');
  };

  const handleBack = () => {
    saveFormData();
    navigate('/booking/step/3');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="container">
          <div className="progress-steps">
            <div className="progress-line">
              <div className="progress-line-fill" style={{ width: '80%' }}></div>
            </div>
            
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Details</div>
            </div>
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Medical</div>
            </div>
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Cabin</div>
            </div>
            <div className="step active">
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
              <h2 className="section-title">What are you bringing to your new world?</h2>
              <p className="section-subtitle">
                Standard allowance: <span className="cargo-allowance">
                  {cargoAllowances[cabinData.selectedCabin as keyof typeof cargoAllowances]}
                </span>. Additional cargo available at ¢ {CARGO_PRICE_PER_10KG.toLocaleString()} per {CARGO_UNIT_SIZE}kg.
              </p>

              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-field">
                  <label className="form-label">Additional Cargo (beyond standard allowance)</label>
                  <CustomDropdown
                    value={formData.additionalCargo}
                    onChange={(value) => handleCargoChange(parseInt(value))}
                    options={cargoOptions.map(opt => ({ value: opt.kg, label: opt.label }))}
                    placeholder="Select cargo amount"
                  />
                </div>

                <div className="warning-box">
                  <p><strong>Restricted Items:</strong></p>
                  <ul>
                    <li>Biological samples (requires special permit)</li>
                    <li>Volatile chemicals or explosives</li>
                    <li>Weapons (colony-specific regulations apply)</li>
                    <li>Live animals (see pet transport options)</li>
                  </ul>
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

                <div className="info-box">
                  <p><strong>Smart packing suggestions:</strong> Climate-appropriate clothing for Proxima Centauri b, personal data archives (recommend 500GB+ storage), heirloom items for psychological continuity, medical records and prescriptions.</p>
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
              cabinType={cabinData.name}
              basePrice={cabinData.price}
              additionalCosts={getCargoFee() > 0 ? [{
                label: `Additional cargo (${formData.additionalCargo}kg)`,
                amount: getCargoFee()
              }] : []}
              totalPrice={getTotalCost()}
            />

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleBack}>
                ← Back
              </button>
              <button className="btn btn-primary" onClick={handleContinue}>
                Continue to Payment →
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingStep4Page;