import type { Flight, SearchCriteria, Destination, Carrier } from '../types';
import flightData from '../data/flight-data.json';

/**
 * Deterministic route assignments ensure consistent flight availability across sessions.
 * Each carrier serves specific destinations based on their tier and business model.
 * 
 * This mapping creates a realistic travel ecosystem where:
 * - Premium carriers (IT, CV) focus on popular, well-established routes to closer destinations
 * - Mid-tier carriers (SX, SP) offer a balanced mix of routes at competitive prices
 * - Budget carriers (HF, VT, DS, CR) specialize in longer, less popular routes with lower fares
 * 
 * The deterministic nature means the same search criteria will always return the same carriers,
 * providing a consistent user experience while simulating a real flight booking system.
 */
const carrierRoutes: { [key: string]: string[] } = {
  // Premium carriers serve popular close/medium destinations
  'it': ['proxima-b', 'ross-128b', 'trappist-1e', 'gliese-667cc'], // Infinity Transits
  'cv': ['proxima-b', 'teegarden-b', 'lhs-1140b', 'wolf-1061c'], // Cosmos Voyager
  
  // Mid-tier carriers serve mix of close and far destinations  
  'sx': ['ross-128b', 'wolf-1061c', 'toi-700d', 'k2-18b'], // Starlight Express
  'sp': ['gliese-667cc', 'teegarden-b', 'kepler-1649c', 'trappist-1e'], // Stellar Pathways
  
  // Budget carriers serve longer routes and less popular destinations
  'hf': ['lhs-1140b', 'toi-700d', 'kepler-442b', 'kepler-452b'], // Horizon Fleet
  'vt': ['k2-18b', 'kepler-1649c', 'kepler-442b'], // Void Transit
  'ds': ['kepler-442b', 'kepler-452b', 'kepler-1649c'], // DeepSpace Lines
  'cr': ['kepler-452b', 'kepler-442b'] // Celestial Routes - cheapest, longest routes only
};

/**
 * Simple hash function for deterministic "randomness" based on search criteria.
 * 
 * This function converts a string into a consistent numeric hash value using a
 * simple polynomial rolling hash algorithm. The same input will always produce
 * the same output, which allows us to generate "random-looking" but deterministic
 * flight data based on search parameters.
 * 
 * Algorithm: For each character, multiply the current hash by 32 (left shift by 5),
 * subtract the original hash, then add the character code. This creates good
 * distribution while remaining simple and fast.
 * 
 * @param str - Input string to hash (typically search criteria)
 * @returns Positive integer hash value
 */
const hashString = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char; // hash * 31 + char
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
};

/**
 * Generate deterministic flights based on search criteria.
 * 
 * This function creates a realistic set of flight options by:
 * 1. Finding carriers that serve the requested destination
 * 2. Generating consistent flight details using a hash of the search criteria
 * 3. Applying carrier-specific pricing, timing, and transit variations
 * 
 * The deterministic approach ensures that:
 * - Same search always returns same flights (no random variation between searches)
 * - Different dates/origins produce different but consistent results
 * - Flight characteristics match carrier tier (premium vs budget)
 * 
 * @param searchCriteria - User's search parameters (origin, destination, date)
 * @returns Array of available flights, or empty array if destination not found
 */
export const generateFlights = (searchCriteria: SearchCriteria): Flight[] => {
  const { origin, destination, date } = searchCriteria;
  
  // Find the destination data
  const destinationData = flightData.destinations.find(d => d.id === destination);
  if (!destinationData) return [];

  // Find carriers that serve this destination based on route assignments
  const availableCarriers = flightData.carriers.filter(carrier => 
    carrierRoutes[carrier.id]?.includes(destination)
  );

  if (availableCarriers.length === 0) return [];

  // Create deterministic seed from search criteria for consistent "randomness"
  const searchSeed = hashString(`${origin}-${destination}-${date}`);
  
  const flights: Flight[] = [];
  
  // Ship naming conventions for variety and realism
  const shipNames = ['Meridian', 'Zenith', 'Aurora', 'Phoenix', 'Enterprise', 'Discovery', 'Horizon', 'Endeavor'];
  const shipClasses = ['Alcubierre-class', 'Quantum-class', 'Explorer-class', 'Constellation-class'];
  
  // Generate one flight per available carrier
  availableCarriers.forEach((carrier, index) => {
    /**
     * Carrier pricing multipliers reflect service tier:
     * - Premium (IT: 1.45x, CV: 1.25x): Higher prices for better service, faster routes
     * - Mid-tier (SX: 1.10x, SP: 1.00x): Balanced pricing and service
     * - Budget (HF: 0.95x, VT: 0.85x, DS: 0.80x, CR: 0.75x): Lower prices, longer routes
     */
    const carrierMultipliers: { [key: string]: number } = {
      'it': 1.45, 'cv': 1.25, 'sx': 1.10, 'sp': 1.00,
      'hf': 0.95, 'vt': 0.85, 'ds': 0.80, 'cr': 0.75
    };
    
    const multiplier = carrierMultipliers[carrier.id] || 1.0;
    const basePrice = destinationData.baseFare * multiplier;
    
    /**
     * Carrier departure time preferences create realistic scheduling patterns:
     * - Premium carriers offer convenient times (early morning, afternoon, late evening)
     * - Mid-tier carriers focus on business-friendly hours
     * - Budget carriers use off-peak times to reduce costs
     * 
     * Each carrier has 3 departure slots to provide options without overwhelming users
     */
    const carrierDepartureTimes: { [key: string]: string[] } = {
      'it': ['06:30', '14:15', '22:45'], // Premium early/afternoon/late
      'cv': ['07:45', '15:30', '23:15'], // Slightly offset from IT
      'sx': ['08:00', '12:30', '20:00'], // Business hours focused
      'sp': ['09:15', '16:45', '21:30'], // Mid-morning and evening
      'hf': ['10:30', '18:00', '23:45'], // Later departures
      'vt': ['11:45', '19:15', '00:30'], // Night owl carrier
      'ds': ['05:45', '13:00', '20:45'], // Budget early/standard times
      'cr': ['06:00', '17:30', '22:00']  // Dawn and dusk specialist
    };
    
    const availableTimes = carrierDepartureTimes[carrier.id] || ['14:00'];
    // Use deterministic selection based on search seed to pick one of the 3 time slots
    const timeIndex = (searchSeed + index) % availableTimes.length;
    const departureTime = availableTimes[timeIndex];

    /**
     * Transit time variations reflect carrier efficiency and route optimization:
     * - Premium carriers: Faster routes, better engines, optimized trajectories (-0.1 years, -1 day)
     * - Budget carriers: Slower routes, older engines, less direct paths (+0.2 years, +7 days)
     * 
     * These modifiers are applied to the base destination transit time to create
     * realistic variation between carriers while maintaining physical plausibility
     */
    const carrierTransitModifiers: { [key: string]: { yearsMod: number, daysMod: number } } = {
      'it': { yearsMod: -0.1, daysMod: -1 },  // Premium: faster routes, better engines
      'cv': { yearsMod: -0.05, daysMod: 0 },  // Slightly faster
      'sx': { yearsMod: 0, daysMod: 1 },      // Standard timing
      'sp': { yearsMod: 0, daysMod: 0 },      // Baseline
      'hf': { yearsMod: 0.05, daysMod: 2 },   // Slightly slower
      'vt': { yearsMod: 0.1, daysMod: 3 },    // Budget: longer routes
      'ds': { yearsMod: 0.15, daysMod: 5 },   // Slower engines
      'cr': { yearsMod: 0.2, daysMod: 7 }     // Cheapest: longest routes
    };

    const modifier = carrierTransitModifiers[carrier.id] || { yearsMod: 0, daysMod: 0 };
    
    // Calculate varied transit times deterministically
    const baseYears = destinationData.transitYears;
    const baseDays = destinationData.transitDays;
    
    // Use deterministic variation based on search seed and carrier
    const carrierSeed = searchSeed + hashString(carrier.id);
    const yearVariation = ((carrierSeed % 21) - 10) / 100; // ±0.1 years deterministic
    const dayVariation = ((carrierSeed % 7) - 3); // ±3 days deterministic
    
    const finalYears = Math.max(0.1, baseYears + modifier.yearsMod + yearVariation);
    const finalDays = Math.max(1, baseDays + modifier.daysMod + dayVariation);

    // Generate deterministic flight number
    const flightNumberSeed = hashString(`${carrier.code}-${destination}-${date}`);
    const flightNumber = `${carrier.code}${(flightNumberSeed % 900) + 100}`;

    // Generate deterministic ship details
    const shipSeed = hashString(`${carrier.id}-${destination}`);
    const shipPrefixes = ['CSS', 'ISV', 'USV', 'ESV', 'TSV'];
    const shipPrefix = shipPrefixes[shipSeed % shipPrefixes.length];
    const shipName = `${shipPrefix} ${shipNames[shipSeed % shipNames.length]}`;
    const shipClass = shipClasses[shipSeed % shipClasses.length];

    // Calculate arrival date (simplified)
    const departureDate = new Date(date);
    const arrivalDate = new Date(departureDate);
    arrivalDate.setFullYear(arrivalDate.getFullYear() + Math.floor(finalYears));

    // Generate deterministic availability
    const availabilitySeed = hashString(`${carrier.id}-${destination}-${date}-availability`);
    const economySeats = ((availabilitySeed % 50) + 10);
    const premiumSeats = (((availabilitySeed + 1) % 20) + 5);
    const familySeats = (((availabilitySeed + 2) % 10) + 2);

    const flight: Flight = {
      id: `${carrier.id}-${origin}-${destination}-${date}`,
      destinationId: destination,
      destinationName: destinationData.name,
      carrierId: carrier.id,
      carrierName: carrier.name,
      flightNumber,
      shipName,
      shipClass,
      departureDate: date,
      departureTime: departureTime,
      arrivalDate: arrivalDate.toISOString().split('T')[0],
      transitYears: Math.round(finalYears * 10) / 10, // Round to 1 decimal
      transitDaysSubjective: Math.round(finalDays),
      rating: carrier.rating,
      arrivalRate: carrier.arrivalRate,
      price: {
        economy: Math.floor(basePrice),
        premium: Math.floor(basePrice * 1.5),
        family: Math.floor(basePrice * 1.2)
      },
      availability: {
        economy: economySeats,
        premium: premiumSeats,
        family: familySeats
      }
    };

    flights.push(flight);
  });

  return flights;
};

// Sort flights by different criteria
export const sortFlights = (flights: Flight[], sortBy: string): Flight[] => {
  const sortedFlights = [...flights];
  
  switch (sortBy) {
    case 'price-low':
      return sortedFlights.sort((a, b) => a.price.economy - b.price.economy);
    case 'price-high':
      return sortedFlights.sort((a, b) => b.price.economy - a.price.economy);
    case 'departure':
      return sortedFlights.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    case 'carrier':
      return sortedFlights.sort((a, b) => a.carrierName.localeCompare(b.carrierName));
    case 'rating':
      return sortedFlights.sort((a, b) => b.rating - a.rating);
    default:
      return sortedFlights;
  }
};

// Get all destinations sorted by distance (low to high)
export const getDestinations = (): Destination[] => {
  return [...flightData.destinations].sort((a, b) => a.transitYears - b.transitYears);
};

// Get only bookable destinations (< 60 years transit time)
export const getBookableDestinations = (): Destination[] => {
  return [...flightData.destinations]
    .filter(d => d.transitYears < 60)
    .sort((a, b) => a.transitYears - b.transitYears);
};

// Get coming soon destinations (60+ years transit time)
export const getComingSoonDestinations = (): Destination[] => {
  return [...flightData.destinations]
    .filter(d => d.transitYears >= 60)
    .sort((a, b) => a.transitYears - b.transitYears);
};

// Check if a destination is bookable
export const isDestinationBookable = (destinationId: string): boolean => {
  const destination = getDestinationById(destinationId);
  return destination ? destination.transitYears < 60 : false;
};

// Get all carriers
export const getCarriers = (): Carrier[] => {
  return flightData.carriers;
};

// Get destination by ID
export const getDestinationById = (id: string): Destination | undefined => {
  return flightData.destinations.find(d => d.id === id);
};

// Get carrier by ID
export const getCarrierById = (id: string): Carrier | undefined => {
  return flightData.carriers.find(c => c.id === id);
};

// Format price for display
export const formatPrice = (price: number): string => {
  return `${(price / 1000).toFixed(0)}K ¢`;
};

// Format date for display
export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

// Format time for display
export const formatTime = (timeStr: string): string => {
  return timeStr;
};

// Validate search criteria
export const validateSearchCriteria = (criteria: SearchCriteria): string[] => {
  const errors: string[] = [];
  
  if (!criteria.origin) {
    errors.push('Please select an origin location');
  }
  
  if (!criteria.destination) {
    errors.push('Please select a destination');
  }
  
  if (!criteria.date) {
    errors.push('Please select a departure date');
  }
  
  return errors;
};