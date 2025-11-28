import type { SearchCriteria, Flight } from '../types';
import { getDestinationById } from '../services/flightService';
import { sanitizeInput } from '../../../shared/utils/validation';
import { logError, logWarn } from '../../../shared/utils/logger';

// Session Storage Keys
const SEARCH_CRITERIA_KEY = 'searchCriteria';
const SELECTED_FLIGHT_KEY = 'selectedFlight';

// Local Storage Keys
const BOOKING_STEP_PREFIX = 'nextdotBookingStep';

// Session Storage Functions (for search and flight selection)
export const saveSearchCriteria = (criteria: SearchCriteria): void => {
  try {
    sessionStorage.setItem(SEARCH_CRITERIA_KEY, JSON.stringify(criteria));
  } catch (error) {
    logError('Failed to save search criteria', error);
  }
};

export const getSearchCriteria = (): SearchCriteria | null => {
  try {
    const stored = sessionStorage.getItem(SEARCH_CRITERIA_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    logError('Failed to get search criteria', error);
    return null;
  }
};

export const saveSelectedFlight = (flight: Flight, cabinType: string, price: number): void => {
  try {
    const flightData = {
      flight,
      cabinType,
      price
    };
    sessionStorage.setItem(SELECTED_FLIGHT_KEY, JSON.stringify(flightData));
  } catch (error) {
    logError('Failed to save selected flight', error);
  }
};

export const getSelectedFlight = (): { flight: Flight; cabinType: string; price: number } | null => {
  try {
    const stored = sessionStorage.getItem(SELECTED_FLIGHT_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    logError('Failed to get selected flight', error);
    return null;
  }
};

// Local Storage Functions (for booking form persistence)
export const saveBookingStep = (step: number, data: unknown): void => {
  try {
    const key = `${BOOKING_STEP_PREFIX}${step}`;
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    logError(`Failed to save booking step ${step}`, error);
  }
};

// Sanitize stored data to prevent XSS persistence
const sanitizeStoredData = (data: unknown): unknown => {
  if (typeof data === 'string') {
    return sanitizeInput(data);
  }
  
  if (Array.isArray(data)) {
    return data.map(item => sanitizeStoredData(item));
  }
  
  if (data && typeof data === 'object') {
    return Object.entries(data).reduce((acc, [key, value]) => {
      acc[key] = sanitizeStoredData(value);
      return acc;
    }, {} as Record<string, unknown>);
  }
  
  return data;
};

export const getBookingStep = (step: number): unknown | null => {
  try {
    const key = `${BOOKING_STEP_PREFIX}${step}`;
    const stored = localStorage.getItem(key);
    if (!stored) return null;
    
    const data = JSON.parse(stored);
    // Sanitize all data loaded from storage
    return sanitizeStoredData(data);
  } catch (error) {
    logError(`Failed to get booking step ${step}`, error);
    return null;
  }
};

export const getAllBookingSteps = (): Record<string, unknown> => {
  const bookingData: Record<string, unknown> = {};
  
  for (let i = 1; i <= 7; i++) {
    const stepData = getBookingStep(i);
    if (stepData) {
      bookingData[`step${i}`] = stepData;
    }
  }
  
  return bookingData;
};

export const clearBookingData = (): void => {
  try {
    for (let i = 1; i <= 7; i++) {
      const key = `${BOOKING_STEP_PREFIX}${i}`;
      localStorage.removeItem(key);
    }
    sessionStorage.removeItem(SELECTED_FLIGHT_KEY);
  } catch (error) {
    logError('Failed to clear booking data', error);
  }
};

// Auto-save functionality for forms
export const createAutoSave = (step: number, debounceMs: number = 1000) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  
  return (data: unknown) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      saveBookingStep(step, data);
    }, debounceMs);
  };
};

// Check if booking data exists (for "Save for Later" functionality)
export const hasExistingBookingData = (): boolean => {
  for (let i = 1; i <= 7; i++) {
    if (getBookingStep(i)) {
      return true;
    }
  }
  return false;
};

// Helper function to format date without timezone issues
const formatDateLocal = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Get journey summary data for booking forms
export const getJourneySummary = () => {
  const searchCriteria = getSearchCriteria();
  const selectedFlight = getSelectedFlight();
  
  // Generate dynamic default dates (current date + 100 days for departure)
  const today = new Date();
  const defaultDeparture = new Date(today);
  defaultDeparture.setDate(defaultDeparture.getDate() + 100);
  
  const defaultArrival = new Date(defaultDeparture);
  defaultArrival.setFullYear(defaultArrival.getFullYear() + 6); // 6 years later
  
  // Default values when no search/flight data is available
  const defaults = {
    destination: 'Proxima Centauri b',
    departure: formatDateLocal(defaultDeparture),
    arrival: formatDateLocal(defaultArrival),
    transitTime: '6.2 yrs / 3 days',
    ship: 'CSS Meridian',
    cabinType: 'Economy Pod',
    basePrice: 847000
  };
  
  if (selectedFlight && searchCriteria) {
    // Map cabin types to display names
    const cabinDisplayNames = {
      economy: 'Economy Pod',
      premium: 'Premium Suite',
      family: 'Family Quarters'
    };
    
    // Calculate arrival date based on departure date and transit years
    const departureDate = new Date(selectedFlight.flight.departureDate);
    const arrivalDate = new Date(departureDate);
    arrivalDate.setFullYear(arrivalDate.getFullYear() + selectedFlight.flight.transitYears);
    
    return {
      destination: selectedFlight.flight.destinationName,
      departure: formatDateLocal(selectedFlight.flight.departureDate),
      arrival: formatDateLocal(arrivalDate),
      transitTime: `${selectedFlight.flight.transitYears} yrs / ${selectedFlight.flight.transitDaysSubjective} days`,
      ship: selectedFlight.flight.shipName,
      cabinType: cabinDisplayNames[selectedFlight.cabinType as keyof typeof cabinDisplayNames] || selectedFlight.cabinType,
      basePrice: selectedFlight.price
    };
  }
  
  // If we have search criteria but no selected flight, use search data with defaults
  if (searchCriteria) {
    const destination = getDestinationById(searchCriteria.destination);
    
    // Calculate arrival date if we have departure date
    let arrival = defaults.arrival;
    if (searchCriteria.date) {
      const departureDate = new Date(searchCriteria.date);
      const arrivalDate = new Date(departureDate);
      arrivalDate.setFullYear(arrivalDate.getFullYear() + 6); // Default 6 years
      arrival = formatDateLocal(arrivalDate);
    }
    
    return {
      destination: destination?.name || searchCriteria.destination || defaults.destination,
      departure: searchCriteria.date || defaults.departure,
      arrival: arrival,
      transitTime: defaults.transitTime,
      ship: defaults.ship,
      cabinType: defaults.cabinType,
      basePrice: defaults.basePrice
    };
  }
  
  // Return defaults if no data is available
  return defaults;
};

// Get booking progress (percentage of completed steps)
export const getBookingProgress = (): number => {
  let completedSteps = 0;
  
  for (let i = 1; i <= 7; i++) {
    if (getBookingStep(i)) {
      completedSteps++;
    }
  }
  
  return Math.round((completedSteps / 7) * 100);
};

// Check if user has any journey data (for determining if we should show defaults)
export const hasJourneyData = (): boolean => {
  const searchCriteria = getSearchCriteria();
  const selectedFlight = getSelectedFlight();
  return !!(searchCriteria || selectedFlight);
};

// Validate storage availability
export const isStorageAvailable = (): { localStorage: boolean; sessionStorage: boolean } => {
  const testKey = 'test';
  const testValue = 'test';
  
  let localStorageAvailable = false;
  let sessionStorageAvailable = false;
  
  try {
    localStorage.setItem(testKey, testValue);
    localStorage.removeItem(testKey);
    localStorageAvailable = true;
  } catch (error) {
    logWarn('localStorage not available', error);
  }
  
  try {
    sessionStorage.setItem(testKey, testValue);
    sessionStorage.removeItem(testKey);
    sessionStorageAvailable = true;
  } catch (error) {
    logWarn('sessionStorage not available', error);
  }
  
  return { localStorage: localStorageAvailable, sessionStorage: sessionStorageAvailable };
};