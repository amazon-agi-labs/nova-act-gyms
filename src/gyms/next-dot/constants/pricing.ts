/**
 * Pricing constants for cargo and booking calculations
 */

// Cargo pricing
export const CARGO_PRICE_PER_10KG = 15000; // Credits per 10kg of additional cargo
export const CARGO_UNIT_SIZE = 10; // kg per pricing unit

// Cabin pricing multipliers (relative to base fare)
export const CABIN_MULTIPLIERS = {
  economy: 1.0,
  premium: 1.5,
  family: 1.2,
} as const;

/**
 * Calculate cargo fee based on additional weight
 * @param additionalCargoKg - Additional cargo weight in kg
 * @returns Total cargo fee in credits
 */
export const calculateCargoFee = (additionalCargoKg: number): number => {
  return (additionalCargoKg / CARGO_UNIT_SIZE) * CARGO_PRICE_PER_10KG;
};
