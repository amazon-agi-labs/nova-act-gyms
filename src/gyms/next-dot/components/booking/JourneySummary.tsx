import React from 'react';

interface JourneySummaryProps {
  destination: string;
  departure: string;
  arrival: string;
  transitTime: string;
  ship: string;
  cabinType: string;
  basePrice: number;
  additionalCosts?: Array<{
    label: string;
    amount: number;
  }>;
  totalPrice?: number;
}

/**
 * Reusable journey summary component displayed in booking flow sidebar.
 * Shows key trip details and pricing breakdown.
 */
const JourneySummary: React.FC<JourneySummaryProps> = ({
  destination,
  departure,
  arrival,
  transitTime,
  ship,
  cabinType,
  basePrice,
  additionalCosts = [],
  totalPrice
}) => {
  const formatPrice = (price: number): string => {
    return '¢ ' + price.toLocaleString();
  };

  const calculatedTotal = totalPrice || (basePrice + additionalCosts.reduce((sum, cost) => sum + cost.amount, 0));

  return (
    <div className="booking-summary">
      <h3 className="summary-title">Journey Summary</h3>
      
      <div className="summary-item">
        <span className="summary-label">Destination</span>
        <span className="summary-value">{destination}</span>
      </div>
      
      <div className="summary-item">
        <span className="summary-label">Departure</span>
        <span className="summary-value">{departure}</span>
      </div>
      
      <div className="summary-item">
        <span className="summary-label">Arrival (Local)</span>
        <span className="summary-value">{arrival}</span>
      </div>
      
      <div className="summary-item">
        <span className="summary-label">Transit Time</span>
        <span className="summary-value">{transitTime}</span>
      </div>
      
      <div className="summary-item">
        <span className="summary-label">Ship</span>
        <span className="summary-value">{ship}</span>
      </div>
      
      <div className="summary-item">
        <span className="summary-label">Cabin Class</span>
        <span className="summary-value">{cabinType}</span>
      </div>

      {additionalCosts.length > 0 && (
        <>
          <div className="summary-item">
            <span className="summary-label">Base Fare</span>
            <span className="summary-value">{formatPrice(basePrice)}</span>
          </div>
          
          {additionalCosts.map((cost, index) => (
            <div key={index} className="summary-addon">
              + {cost.label}: {formatPrice(cost.amount)}
            </div>
          ))}
        </>
      )}

      <div className="summary-total">
        <span className="total-label">Total Cost</span>
        <span className="total-amount">{formatPrice(calculatedTotal)}</span>
      </div>
    </div>
  );
};

export default JourneySummary;
