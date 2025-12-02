// Import shared styles first
import './shared/styles/shared.css';

// Import gym-specific styles
import './gyms/home/styles/gym-home.css';
import './gyms/next-dot/styles/components.css';

import { Fragment } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

function BackgroundElements() {
  const location = useLocation();
  const isGymHome = location.pathname === '/';
  
  if (isGymHome) return null;
  
  return (
    <>
      <div className="starfield"></div>
      <div className="nebula-overlay"></div>
    </>
  );
}

// Import shared components
import ScrollToTop from './shared/components/ScrollToTop';
import GymBanner from './shared/components/GymBanner';

// Import Gym Home pages
import GymHomePage from './gyms/home/pages/GymHomePage';

// Import NextDot pages
import HomePage from './gyms/next-dot/pages/HomePage';
import BookingSearchPage from './gyms/next-dot/pages/BookingSearchPage';
import FlightResultsPage from './gyms/next-dot/pages/FlightResultsPage';
import WhyGoPage from './gyms/next-dot/pages/WhyGoPage';
import DestinationDetailPage from './gyms/next-dot/pages/DestinationDetailPage';
import BookingFormPage from './gyms/next-dot/pages/BookingFormPage';

function App() {
  return (
    <Router basename="/act/gym">
      <Fragment>
        <GymBanner />
        <ScrollToTop />
        <BackgroundElements />
        
        <Routes>
          {/* Gym Home - Landing page for all experiences */}
          <Route path="/" element={<GymHomePage />} />
          
          {/* NextDot Travels routes */}
          <Route path="/next-dot" element={<HomePage />} />
          <Route path="/next-dot/search" element={<BookingSearchPage />} />
          <Route path="/next-dot/results" element={<FlightResultsPage />} />
          <Route path="/next-dot/why-go" element={<WhyGoPage />} />
          <Route path="/next-dot/destination/:destinationId" element={<DestinationDetailPage />} />
          
          {/* NextDot booking routes */}
          <Route path="/next-dot/booking/step/:step" element={<BookingFormPage />} />
          <Route path="/next-dot/booking/confirmation" element={<BookingFormPage />} />
          <Route path="/next-dot/booking" element={<Navigate to="/next-dot/booking/step/1" replace />} />
          
          {/* Catch all - redirect to gym home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Fragment>
    </Router>
  );
}

export default App;
