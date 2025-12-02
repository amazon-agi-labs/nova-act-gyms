// Form validation utilities with security measures

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// XSS Protection - Sanitize input by removing/escaping dangerous characters
export const sanitizeInput = (input: string): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers like onclick=
    .replace(/script/gi, '') // Remove script tags
    .replace(/eval\(/gi, '') // Remove eval calls
    .trim();
};

// HTML Entity Encoding for display
export const escapeHtml = (text: string): string => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// Input length validation
export const validateLength = (input: string, min: number, max: number, fieldName: string): string | null => {
  const sanitized = sanitizeInput(input);
  if (sanitized.length < min) {
    return `${fieldName} must be at least ${min} characters long`;
  }
  if (sanitized.length > max) {
    return `${fieldName} must be no more than ${max} characters long`;
  }
  return null;
};

// Alphanumeric validation (names, etc.)
export const validateAlphanumeric = (input: string, fieldName: string, allowSpaces = true): string | null => {
  const sanitized = sanitizeInput(input);
  const pattern = allowSpaces ? /^[a-zA-Z0-9\s\-'\.]+$/ : /^[a-zA-Z0-9\-'\.]+$/;
  
  if (!pattern.test(sanitized)) {
    return `${fieldName} contains invalid characters`;
  }
  return null;
};

// Numeric validation
export const validateNumeric = (input: string | number, fieldName: string, min?: number, max?: number): string | null => {
  const num = typeof input === 'string' ? parseFloat(sanitizeInput(input)) : input;
  
  if (isNaN(num)) {
    return `${fieldName} must be a valid number`;
  }
  
  if (min !== undefined && num < min) {
    return `${fieldName} must be at least ${min}`;
  }
  
  if (max !== undefined && num > max) {
    return `${fieldName} must be no more than ${max}`;
  }
  
  return null;
};

// Email validation with sanitization
export const validateEmail = (email: string): ValidationResult => {
  const sanitized = sanitizeInput(email);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  const errors: string[] = [];
  
  if (!sanitized) {
    errors.push('Email is required');
  } else if (!emailRegex.test(sanitized)) {
    errors.push('Please enter a valid email address');
  } else if (sanitized.length > 254) {
    errors.push('Email address is too long');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Phone validation with sanitization - E.164 format (more restrictive)
export const validatePhone = (phone: string): ValidationResult => {
  const sanitized = sanitizeInput(phone);
  const errors: string[] = [];
  
  // Normalize phone number by removing formatting characters
  const normalizedPhone = sanitized.replace(/[\s\-()]/g, '');
  
  // E.164 format: +[country code][number] (10-15 digits total)
  const phoneRegex = /^\+?[1-9]\d{9,14}$/;
  
  if (!phoneRegex.test(normalizedPhone)) {
    errors.push('Please enter a valid phone number (10-15 digits)');
  }
  
  // Additional check: ensure it starts with a valid digit (not 0)
  const firstDigit = normalizedPhone.replace(/^\+/, '')[0];
  if (firstDigit === '0') {
    errors.push('Phone number cannot start with 0');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Earth ID validation (format: XXX-XX-XXXX)
export const validateEarthId = (earthId: string): boolean => {
  const earthIdRegex = /^\d{3}-\d{2}-\d{4}$/;
  return earthIdRegex.test(earthId);
};

// Date validation (not in the past)
export const validateFutureDate = (dateStr: string): boolean => {
  // Parse date string as local date to avoid timezone issues
  const [year, month, day] = dateStr.split('-').map(Number);
  const selectedDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

// File validation
export const validateFile = (file: File, allowedTypes: string[], maxSizeMB: number): ValidationResult => {
  const errors: string[] = [];
  
  // Check file type
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  if (!fileExtension || !allowedTypes.includes(fileExtension)) {
    errors.push(`File type must be one of: ${allowedTypes.join(', ')}`);
  }
  
  // Check file size
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    errors.push(`File size must be less than ${maxSizeMB}MB`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Required field validation with sanitization
export const validateRequired = (value: unknown, fieldName: string): string | null => {
  if (!value || (typeof value === 'string' && sanitizeInput(value).trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

// Name validation (full name, emergency contact, etc.)
export const validateName = (name: string, fieldName: string): ValidationResult => {
  const errors: string[] = [];
  const sanitized = sanitizeInput(name);
  
  // Required check
  if (!sanitized.trim()) {
    errors.push(`${fieldName} is required`);
    return { isValid: false, errors };
  }
  
  // Length check
  const lengthError = validateLength(sanitized, 2, 100, fieldName);
  if (lengthError) errors.push(lengthError);
  
  // Character validation - only letters, spaces, hyphens, apostrophes
  const namePattern = /^[a-zA-Z\s\-'\.]+$/;
  if (!namePattern.test(sanitized)) {
    errors.push(`${fieldName} can only contain letters, spaces, hyphens, and apostrophes`);
  }
  
  // No consecutive special characters
  if (/[-'\.]{2,}/.test(sanitized)) {
    errors.push(`${fieldName} cannot contain consecutive special characters`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Credit card validation
export const validateCreditCard = (cardNumber: string): ValidationResult => {
  const errors: string[] = [];
  const sanitized = sanitizeInput(cardNumber).replace(/\s/g, ''); // Remove spaces
  
  // Only digits allowed
  if (!/^\d+$/.test(sanitized)) {
    errors.push('Credit card number can only contain digits');
    return { isValid: false, errors };
  }
  
  // Length check (13-19 digits for most cards)
  if (sanitized.length < 13 || sanitized.length > 19) {
    errors.push('Credit card number must be between 13-19 digits');
  }
  
  // Basic Luhn algorithm check
  let sum = 0;
  let isEven = false;
  
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i));
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  if (sum % 10 !== 0) {
    errors.push('Credit card number is invalid');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// CVC validation
export const validateCVC = (cvc: string): ValidationResult => {
  const errors: string[] = [];
  const sanitized = sanitizeInput(cvc);
  
  if (!/^\d{3,4}$/.test(sanitized)) {
    errors.push('Security code must be 3 or 4 digits');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Expiry date validation
export const validateExpiryDate = (expiry: string): ValidationResult => {
  const errors: string[] = [];
  const sanitized = sanitizeInput(expiry);
  
  // Format: MM/YY or MM/YYYY
  const expiryPattern = /^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/;
  
  if (!expiryPattern.test(sanitized)) {
    errors.push('Expiry date must be in MM/YY format');
    return { isValid: false, errors };
  }
  
  const [month, year] = sanitized.split('/');
  const fullYear = year.length === 2 ? 2000 + parseInt(year) : parseInt(year);
  const expiryDate = new Date(fullYear, parseInt(month) - 1);
  const today = new Date();
  
  if (expiryDate < today) {
    errors.push('Card has expired');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Secure traveler details validation
export const validateTravelerDetails = (data: Record<string, unknown>): ValidationResult => {
  const errors: string[] = [];
  
  // Full name validation
  if (data.fullName) {
    const nameValidation = validateName(data.fullName as string, 'Full Name');
    errors.push(...nameValidation.errors);
  } else {
    errors.push('Full Name is required');
  }
  
  // Birth date validation
  if (data.birthDate) {
    // Parse date string as local date to avoid timezone issues
    const dateStr = data.birthDate as string;
    const [year, month, day] = dateStr.split('-').map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    const minAge = new Date();
    minAge.setFullYear(today.getFullYear() - 18); // Must be 18+
    
    if (birthDate >= today) {
      errors.push('Birth date must be in the past');
    } else if (birthDate > minAge) {
      errors.push('You must be at least 18 years old to travel');
    }
  } else {
    errors.push('Date of Birth is required');
  }
  
  // Emergency contact validation (optional but if provided, must be valid)
  if (data.emergencyName) {
    const emergencyNameValidation = validateName(data.emergencyName as string, 'Emergency Contact Name');
    errors.push(...emergencyNameValidation.errors);
  }
  
  if (data.emergencyPhone) {
    const phoneValidation = validatePhone(data.emergencyPhone as string);
    errors.push(...phoneValidation.errors);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Secure medical info validation
export const validateMedicalInfo = (data: Record<string, unknown>): ValidationResult => {
  const errors: string[] = [];
  
  // Required radio button selections with whitelist validation
  const validOptions = ['yes', 'no'];
  
  const requiredRadios = [
    { field: 'previousTravel', name: 'Previous Travel Experience' },
    { field: 'implants', name: 'Metal Implants' }
  ];
  
  requiredRadios.forEach(({ field, name }) => {
    const value = data[field] as string;
    if (!value) {
      errors.push(`${name} selection is required`);
    } else if (!validOptions.includes(value)) {
      errors.push(`${name} has invalid selection`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Generic form validation
export const validateForm = (data: any, rules: { [key: string]: (value: any) => string | null }): ValidationResult => {
  const errors: string[] = [];
  
  Object.entries(rules).forEach(([field, validator]) => {
    const error = validator(data[field]);
    if (error) errors.push(error);
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Password strength validation (if needed for future features)
export const validatePasswordStrength = (password: string): ValidationResult => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};