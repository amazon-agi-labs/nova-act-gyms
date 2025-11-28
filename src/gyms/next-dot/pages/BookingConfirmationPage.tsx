import React, { useEffect, useState } from 'react';
import { useNextDotNavigate } from '../hooks/useNextDotNavigate';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { getJourneySummary } from '../utils/storage';
import { logError } from '../../../shared/utils/logger';
import { calculateCargoFee } from '../constants/pricing';
import '../styles/booking-confirmation.css';

interface BookingData {
  destination: string;
  departure: string;
  arrival: string;
  transitTime: string;
  ship: string;
  totalCost: number;
  confirmationNumber: string;
  passengerName: string;
  cabin: string;
}

const BookingConfirmationPage: React.FC = () => {
  const navigate = useNextDotNavigate();
  const [bookingData, setBookingData] = useState<BookingData>(() => {
    // Initialize with journey summary data
    const journeyData = getJourneySummary();
    return {
      destination: journeyData.destination,
      departure: journeyData.departure,
      arrival: journeyData.arrival,
      transitTime: journeyData.transitTime,
      ship: journeyData.ship,
      totalCost: journeyData.basePrice,
      confirmationNumber: `STL-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${journeyData.destination.substring(0, 3).toUpperCase()}`,
      passengerName: 'Space Pioneer',
      cabin: journeyData.cabinType
    };
  });

  useEffect(() => {
    // Load booking data from localStorage and update with actual form data
    const step1Data = localStorage.getItem('nextdotBookingStep1');
    const step3Data = localStorage.getItem('nextdotBookingStep3');
    const step4Data = localStorage.getItem('nextdotBookingStep4');

    const journeyData = getJourneySummary();
    let totalCost = journeyData.basePrice;
    let passengerName = 'Space Pioneer';
    let cabin = journeyData.cabinType;

    if (step1Data) {
      try {
        const data = JSON.parse(step1Data);
        passengerName = data.fullName || 'Space Pioneer';
      } catch (error) {
        logError('Error loading step 1 data', error);
      }
    }

    if (step3Data) {
      try {
        const data = JSON.parse(step3Data);
        totalCost = data.price || journeyData.basePrice;
        cabin = data.name || journeyData.cabinType;
      } catch (error) {
        logError('Error loading step 3 data', error);
      }
    }

    if (step4Data) {
      try {
        const data = JSON.parse(step4Data);
        const cargoFee = calculateCargoFee(data.additionalCargo);
        totalCost += cargoFee;
      } catch (error) {
        logError('Error loading step 4 data', error);
      }
    }

    setBookingData(prev => ({
      ...prev,
      totalCost,
      passengerName,
      cabin
    }));

    // Cleanup function to clear journey data when component unmounts
    return () => {
      // Clear journey data when leaving confirmation page
      // (in case user navigates away without clicking "Return to Home")
      sessionStorage.removeItem('searchCriteria');
      sessionStorage.removeItem('selectedFlight');
    };
  }, []);

  const formatPrice = (price: number): string => {
    return '¢ ' + price.toLocaleString();
  };

  const handleDownloadBoardingPass = () => {
    alert('Boarding pass download feature coming soon!');
  };

  const handleAddToCalendar = () => {
    alert('Calendar integration coming soon!');
  };

  const handleShareJourney = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Interstellar Journey',
        text: `I'm going to ${bookingData.destination}! Departure: ${bookingData.departure}`,
        url: window.location.href
      });
    } else {
      alert('Share feature not supported on this device');
    }
  };

  const handleBackToHome = () => {
    // Clear journey data (search criteria and selected flight)
    // Form data was already cleared after payment completion
    sessionStorage.removeItem('searchCriteria');
    sessionStorage.removeItem('selectedFlight');
    navigate('/');
  };

  return (
    <div className="confirmation-page">
      <div className="starfield"></div>
      <Header />

      <div className="container">
        <div className="success-header">
          <div className="success-icon">✓</div>
          <h1 className="success-title">Welcome to Tomorrow, {bookingData.passengerName}</h1>
          <p className="success-subtitle">
            Your journey to {bookingData.destination} is confirmed. You're going to do something fewer than 0.01% of humans ever will: leave the Solar System.
          </p>
          <div className="confirmation-number">{bookingData.confirmationNumber}</div>
        </div>

        <div className="journey-card">
          <div className="journey-grid">
            <div className="journey-detail">
              <div className="journey-label">Destination</div>
              <div className="journey-value highlight">{bookingData.destination}</div>
            </div>
            <div className="journey-detail">
              <div className="journey-label">Departure</div>
              <div className="journey-value">{bookingData.departure}</div>
            </div>
            <div className="journey-detail">
              <div className="journey-label">Arrival (Local)</div>
              <div className="journey-value">{bookingData.arrival}</div>
            </div>
            <div className="journey-detail">
              <div className="journey-label">Transit Time</div>
              <div className="journey-value">{bookingData.transitTime}</div>
            </div>
            <div className="journey-detail">
              <div className="journey-label">Ship</div>
              <div className="journey-value">{bookingData.ship}</div>
            </div>
            <div className="journey-detail">
              <div className="journey-label">Total Cost</div>
              <div className="journey-value highlight">{formatPrice(bookingData.totalCost)}</div>
            </div>
          </div>
        </div>



        <div className="actions-grid">
          <button className="action-card" onClick={handleDownloadBoardingPass}>
            <div className="action-icon">📄</div>
            <div className="action-title">Download Boarding Pass</div>
            <div className="action-description">Save to device or print</div>
          </button>

          <button className="action-card" onClick={handleAddToCalendar}>
            <div className="action-icon">📅</div>
            <div className="action-title">Add to Calendar</div>
            <div className="action-description">Never miss a milestone</div>
          </button>

          <button className="action-card" onClick={handleShareJourney}>
            <div className="action-icon">🔗</div>
            <div className="action-title">Share Journey</div>
            <div className="action-description">Tell your story</div>
          </button>
        </div>



        <div className="confirmation-footer">
          <p className="footer-text">
            Questions? Contact support at <strong>journey@nextdot.space</strong><br />
            Emergency hotline: <strong>+1 (555) NEXTDOT</strong><br />
            <br />
            See you at the stars.
          </p>
          <button className="btn btn-primary" onClick={handleBackToHome} style={{ marginTop: '2rem' }}>
            Return to Home
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingConfirmationPage;