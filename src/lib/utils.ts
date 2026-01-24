import { format, parse } from "date-fns";
import type { BookingFormData } from "./types";

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate phone number (minimum 10 digits)
 */
export function validatePhone(phone: string): boolean {
  return phone.replace(/\D/g, "").length >= 10;
}

/**
 * Validate name (minimum 3 characters)
 */
export function validateName(name: string): boolean {
  return name.trim().length >= 3;
}

/**
 * Validate booking form data
 * Returns an object with error messages for invalid fields
 */
export function validateBookingForm(
  formData: BookingFormData,
): Partial<BookingFormData> {
  const errors: Partial<BookingFormData> = {};

  if (!formData.name || !validateName(formData.name)) {
    errors.name = "Name must be at least 3 characters";
  }
  if (!formData.email || !validateEmail(formData.email)) {
    errors.email = "Please enter a valid email";
  }
  if (!formData.phone || !validatePhone(formData.phone)) {
    errors.phone = "Please enter a valid phone number (min 10 digits)";
  }

  return errors;
}

/**
 * Generate booking ID from date and reservation ID
 */
export function generateBookingId(date: string, id: number): string {
  return `#RES-${date.replace(/-/g, "")}-${String(id).padStart(3, "0")}`;
}

/**
 * Format booking date from yyyy-MM-dd to readable format
 */
export function formatBookingDate(dateString: string): string {
  return format(
    parse(dateString, "yyyy-MM-dd", new Date()),
    "EEEE, d MMMM yyyy",
  );
}

/**
 * Copy text to clipboard and return promise
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
