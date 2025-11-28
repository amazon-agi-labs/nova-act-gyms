/**
 * Date utilities for Next Dot gym
 * All functions handle dates in local timezone to avoid UTC conversion issues
 */

/**
 * Parse a date string (YYYY-MM-DD) as a local date
 * Avoids timezone issues that occur with new Date(dateString)
 */
export const parseLocalDate = (dateStr: string): Date => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/**
 * Format a Date object to YYYY-MM-DD string using local date components
 * Avoids timezone issues that occur with toISOString()
 */
export const formatDateToString = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format a date string for display (e.g., "Mon, Dec 1, 2025")
 */
export const formatDateForDisplay = (dateStr: string): string => {
  const date = parseLocalDate(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Add years to a date and return the new date
 */
export const addYearsToDate = (date: Date | string, years: number): Date => {
  const d = typeof date === 'string' ? parseLocalDate(date) : new Date(date);
  d.setFullYear(d.getFullYear() + years);
  return d;
};

/**
 * Add days to a date and return the new date
 */
export const addDaysToDate = (date: Date | string, days: number): Date => {
  const d = typeof date === 'string' ? parseLocalDate(date) : new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

/**
 * Calculate arrival date based on departure date and transit years
 */
export const calculateArrivalDate = (departureDate: Date | string, transitYears: number): Date => {
  return addYearsToDate(departureDate, Math.floor(transitYears));
};

/**
 * Calculate arrival date string based on departure date and transit years
 */
export const calculateArrivalDateString = (departureDate: Date | string, transitYears: number): string => {
  const arrivalDate = calculateArrivalDate(departureDate, transitYears);
  return formatDateToString(arrivalDate);
};
