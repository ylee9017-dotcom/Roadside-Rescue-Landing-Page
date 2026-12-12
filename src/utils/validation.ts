import { DispatchFormData } from '../types';

export interface FormValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof DispatchFormData, string>>;
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function validateDispatchForm(data: Partial<DispatchFormData>): FormValidationResult {
  const errors: Partial<Record<keyof DispatchFormData, string>> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.phone || !isValidPhone(data.phone)) {
    errors.phone = 'Please provide a valid 10-digit phone number.';
  }

  if (!data.location || data.location.trim().length < 3) {
    errors.location = 'Please provide your current location or cross streets.';
  }

  if (!data.vehicle || data.vehicle.trim().length < 2) {
    errors.vehicle = 'Please provide year, make, and model (e.g., 2021 Honda Civic).';
  }

  if (!data.serviceIssue) {
    errors.serviceIssue = 'Please select the service required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
