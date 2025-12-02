// Core data types based on existing flight-data.json structure

export interface Destination {
  id: string;
  name: string;
  tagline: string;
  distance: string;
  transitYears: number;
  transitDays: number;
  climate: string;
  gravity: string;
  baseFare: number;
  fuelNote: string;
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  description?: string;
  population?: string;
  avgTemp?: string;
  orbitalPeriod?: string;
  mass?: string;
  atmosphere?: string;
  oxygen?: string;
  radiation?: string;
  water?: string;
  features?: string[];
}

export interface Carrier {
  id: string;
  name: string;
  code: string;
  rating: number;
  arrivalRate: number;
}

export interface Flight {
  id: string;
  destinationId: string;
  destinationName: string;
  carrierId: string;
  carrierName: string;
  flightNumber: string;
  shipName: string;
  shipClass: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  transitYears: number;
  transitDaysSubjective: number;
  rating: number;
  arrivalRate: number;
  price: {
    economy: number;
    premium: number;
    family: number;
  };
  availability: {
    economy: number;
    premium: number;
    family: number;
  };
}

export interface FlightData {
  destinations: Destination[];
  carriers: Carrier[];
  flights?: Flight[]; // Optional as we'll generate flights dynamically
}

// Search and booking types
export interface SearchCriteria {
  origin: string;
  destination: string;
  date: string;
}

// Booking form data types
export interface TravelerDetails {
  fullName: string;
  birthDate: string;
  earthId: string;
  geneticFile?: File;
  emergencyName: string;
  emergencyRelation: string;
  emergencyPhone: string;
  nextOfKin: string;
}

export interface MedicalInfo {
  previousTravel: 'yes' | 'no';
  implants: 'yes' | 'no';
  implantsDetails?: string;
  pregnancy: 'yes' | 'no' | 'na';
  cryoReaction: 'yes' | 'no' | 'unknown';
  medications?: string;
}

export interface CabinPreferences {
  cabinType: 'economy' | 'premium' | 'family';
  selectedPrice: number;
}

export interface CargoInfo {
  personalItems: string[];
  specialCargo?: string;
  cargoWeight: number;
}

export interface LegacyInfo {
  legacyPlan: string;
  earthContacts: string[];
}

export interface InsuranceInfo {
  insuranceType: string;
  coverage: string[];
}

export interface PaymentInfo {
  paymentMethod: string;
  billingAddress: string;
  totalAmount: number;
}

export interface CompleteBookingData {
  selectedFlight: Flight;
  searchCriteria: SearchCriteria;
  step1: TravelerDetails;
  step2: MedicalInfo;
  step3: CabinPreferences;
  step4: CargoInfo;
  step5: LegacyInfo;
  step6: InsuranceInfo;
  step7: PaymentInfo;
}

// Component prop types
export interface HomePageProps {
  onExploreDestinations: () => void;
  onBookTravel: () => void;
  onDestinationSelect: (destinationId: string) => void;
}

export interface BookingSearchPageProps {
  preselectedDestination?: string;
  onSearch: (searchCriteria: SearchCriteria) => void;
}

export interface FlightResultsPageProps {
  searchCriteria: SearchCriteria;
  onFlightSelect: (flight: Flight, cabinType: string) => void;
}

export interface WhyGoPageProps {
  onBookingClick: () => void;
}

export interface BookingFormPageProps {
  step: number;
  selectedFlight: Flight;
  onStepComplete: (stepData: any) => void;
  onNavigateStep: (step: number) => void;
}