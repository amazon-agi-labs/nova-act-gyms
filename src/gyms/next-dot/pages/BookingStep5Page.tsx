import React, { useState, useEffect } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Footer from '../components/layout/Footer';
import JourneySummary from '../components/booking/JourneySummary';
import { getJourneySummary } from '../utils/storage';
import { logError } from '../../../shared/utils/logger';
import { calculateCargoFee } from '../constants/pricing';
import '../styles/booking-step5.css';

interface PaymentData {
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  agreeTerms: boolean;
  prepaidCode: string;
  usePrepaidCode: boolean;
}

interface CabinData {
  selectedCabin: string;
  price: number;
  name: string;
}

interface CargoData {
  additionalCargo: number;
}

const BookingStep5Page: React.FC = () => {
  const navigate = useNextDotNavigate();
  
  const [formData, setFormData] = useState<PaymentData>({
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    agreeTerms: false,
    prepaidCode: '',
    usePrepaidCode: false
  });

  const [cabinData, setCabinData] = useState<CabinData>({
    selectedCabin: 'economy',
    price: 847000,
    name: 'Economy Pod'
  });

  const [cargoData, setCargoData] = useState<CargoData>({
    additionalCargo: 0
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [journeyData, setJourneyData] = useState(getJourneySummary());



  // Load saved data on component mount
  useEffect(() => {
    // Update journey data from sessionStorage
    const updatedJourneyData = getJourneySummary();
    setJourneyData(updatedJourneyData);
    // Load cabin data from step 3, or fall back to journey data from flight selection
    const savedCabin = localStorage.getItem('nextdotBookingStep3');
    if (savedCabin) {
      try {
        const data = JSON.parse(savedCabin);
        setCabinData({
          selectedCabin: data.selectedCabin || 'economy',
          price: data.price || updatedJourneyData.basePrice,
          name: data.name || updatedJourneyData.cabinType
        });
      } catch (error) {
        logError('Error loading cabin data', error);
      }
    } else {
      // No saved cabin data, use journey data from flight selection
      setCabinData({
        selectedCabin: 'economy',
        price: updatedJourneyData.basePrice,
        name: updatedJourneyData.cabinType
      });
    }

    // Load cargo data from step 4
    const savedCargo = localStorage.getItem('nextdotBookingStep4');
    if (savedCargo) {
      try {
        const data = JSON.parse(savedCargo);
        setCargoData({
          additionalCargo: data.additionalCargo || 0
        });
      } catch (error) {
        logError('Error loading cargo data', error);
      }
    }

    // Load payment data from step 5
    const savedPayment = localStorage.getItem('nextdotBookingStep5');
    if (savedPayment) {
      try {
        const data = JSON.parse(savedPayment);
        setFormData(prev => ({ ...prev, ...data }));
      } catch (error) {
        logError('Error loading saved data', error);
      }
    }
  }, []);

  const handleInputChange = (field: keyof PaymentData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]);
  };

  const formatCardNumber = (value: string): string => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.slice(0, 19); // Max 16 digits + 3 spaces
  };

  const formatExpiry = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const formatCvc = (value: string): string => {
    return value.replace(/\D/g, '').slice(0, 4);
  };

  const getCargoFee = (): number => {
    return calculateCargoFee(cargoData.additionalCargo);
  };

  const getTotalCost = (): number => {
    return cabinData.price + getCargoFee();
  };

  const validateForm = (): string[] => {
    const newErrors: string[] = [];
    
    // If using prepaid code, validate it
    if (formData.usePrepaidCode) {
      if (!formData.prepaidCode.trim()) {
        newErrors.push('Prepaid code is required');
      } else if (formData.prepaidCode.trim() !== 'NOVAACT2025') {
        newErrors.push('Invalid prepaid code');
      }
    } else {
      // Validate credit card fields only if not using prepaid code
      if (!formData.cardName.trim()) newErrors.push('Name on card is required');
      if (!formData.cardNumber.replace(/\s/g, '')) newErrors.push('Credit card number is required');
      if (!formData.cardExpiry) newErrors.push('Expiration date is required');
      if (!formData.cardCvc) newErrors.push('Security code is required');
    }
    
    if (!formData.agreeTerms) newErrors.push('You must agree to the Terms of Service');

    return newErrors;
  };

  const saveFormData = () => {
    // Only save non-sensitive fields (never store payment card data)
    const safeData = {
      agreeTerms: formData.agreeTerms,
      usePrepaidCode: formData.usePrepaidCode,
      prepaidCode: formData.prepaidCode
    };
    localStorage.setItem('nextdotBookingStep5', JSON.stringify(safeData));
  };

  const handleCompleteBooking = async () => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsProcessing(true);
    saveFormData();

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      // Clear all booking form data after successful payment
      // This prevents old form data from appearing in future bookings
      for (let i = 1; i <= 5; i++) {
        localStorage.removeItem(`nextdotBookingStep${i}`);
      }
      
      navigate('/booking/confirmation');
    }, 2000);
  };

  const handleBack = () => {
    saveFormData();
    navigate('/booking/step/4');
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
              <div className="progress-line-fill" style={{ width: '100%' }}></div>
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
            <div className="step completed">
              <div className="step-circle">✓</div>
              <div className="step-label">Cargo</div>
            </div>
            <div className="step active">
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
              <h2 className="section-title">Payment Information</h2>
              <p className="section-subtitle">Secure payment processing. Your information is encrypted and protected.</p>

              <form onSubmit={(e) => e.preventDefault()}>
                {/* Payment Method Selection */}
                <div className="payment-method-selection">
                  <div className="payment-option">
                    <input 
                      type="radio" 
                      id="creditCard" 
                      name="paymentMethod" 
                      checked={!formData.usePrepaidCode}
                      onChange={() => handleInputChange('usePrepaidCode', false)}
                    />
                    <label htmlFor="creditCard">Credit Card</label>
                  </div>
                  <div className="payment-option">
                    <input 
                      type="radio" 
                      id="prepaidCode" 
                      name="paymentMethod" 
                      checked={formData.usePrepaidCode}
                      onChange={() => handleInputChange('usePrepaidCode', true)}
                    />
                    <label htmlFor="prepaidCode">Prepaid Code</label>
                  </div>
                </div>

                {formData.usePrepaidCode ? (
                  <div className="prepaid-section">
                    <div className="form-field full-width">
                      <label className="form-label required">Prepaid Code</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        value={formData.prepaidCode}
                        onChange={(e) => handleInputChange('prepaidCode', e.target.value.toUpperCase())}
                        placeholder="Enter your prepaid code" 
                      />
                      <p className="form-hint">Enter your one-time use prepaid code to skip credit card information.</p>
                    </div>
                  </div>
                ) : (
                  <div className="form-grid">
                  <div className="form-field full-width">
                    <label className="form-label required">Name on Card</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value)}
                      placeholder="Full name as it appears on card" 
                    />
                  </div>

                  <div className="form-field full-width">
                    <label className="form-label required">Credit Card Number</label>
                    <div className="input-with-icon">
                      <input 
                        type="text" 
                        className="form-input" 
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
                        placeholder="0000 0000 0000 0000" 
                      />
                      <span className="card-icon">💳</span>
                    </div>
                  </div>

                  <div className="form-field">
                    <label className="form-label required">Expiration Date</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={formData.cardExpiry}
                      onChange={(e) => handleInputChange('cardExpiry', formatExpiry(e.target.value))}
                      placeholder="MM/YY" 
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label required">Security Code</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={formData.cardCvc}
                      onChange={(e) => handleInputChange('cardCvc', formatCvc(e.target.value))}
                      placeholder="CVV" 
                    />
                  </div>
                </div>
                )}

                <div className="form-field full-width" style={{ marginTop: '2rem' }}>
                  <div className="checkbox-field">
                    <input 
                      type="checkbox" 
                      id="agreeTerms" 
                      checked={formData.agreeTerms}
                      onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                    />
                    <label htmlFor="agreeTerms">I agree to the Terms of Service and Interstellar Travel Agreement</label>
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
                label: `Additional cargo (${cargoData.additionalCargo}kg)`,
                amount: getCargoFee()
              }] : []}
              totalPrice={getTotalCost()}
            />

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={handleBack}>
                ← Back
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleCompleteBooking}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing payment...' : `Confirm & Pay ${formatPrice(getTotalCost())}`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingStep5Page;