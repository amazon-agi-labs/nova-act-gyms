import React from 'react';
import { useParams, useLocation, Navigate } from 'react-router-dom';
import { sanitizeInput } from '../../../shared/utils/validation';
import BookingStep1Page from './BookingStep1Page';
import BookingStep2Page from './BookingStep2Page';
import BookingStep3Page from './BookingStep3Page';
import BookingStep4Page from './BookingStep4Page';
import BookingStep5Page from './BookingStep5Page';
import BookingConfirmationPage from './BookingConfirmationPage';

const STEP_COMPONENTS: Record<string, React.ComponentType> = {
  '1': BookingStep1Page,
  '2': BookingStep2Page,
  '3': BookingStep3Page,
  '4': BookingStep4Page,
  '5': BookingStep5Page,
};

const BookingFormPage: React.FC = () => {
  const { step } = useParams<{ step: string }>();
  const location = useLocation();

  // Handle confirmation page
  if (location.pathname.includes('/confirmation')) {
    return <BookingConfirmationPage />;
  }

  // Validate and sanitize step parameter
  if (!step) {
    return <Navigate to="/next-dot/booking/step/1" replace />;
  }

  const sanitizedStep = sanitizeInput(step);
  const StepComponent = STEP_COMPONENTS[sanitizedStep];

  // Invalid step - redirect to step 1
  if (!StepComponent) {
    return <Navigate to="/next-dot/booking/step/1" replace />;
  }

  return <StepComponent />;
};

export default BookingFormPage;