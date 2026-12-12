/**
 * Utility functions for formatting phone numbers, coordinates, and ETA calculation
 */

export function formatPhoneNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}

export function cleanPhoneForTel(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return digits;
}

export function generateGoogleMapsLink(lat: number, lng: number): string {
  const cleanLat = Number(lat.toFixed(6));
  const cleanLng = Number(lng.toFixed(6));
  return `https://maps.google.com/?q=${cleanLat},${cleanLng}`;
}

export function generateTicketNumber(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `APX-${random}`;
}

export function estimateETA(serviceType?: string, county?: string): number {
  let baseMinutes = 18;
  if (county === 'Travis County') baseMinutes = 15;
  if (county === 'Hays County') baseMinutes = 20;
  if (county === 'Williamson County') baseMinutes = 19;

  if (serviceType === 'jump_start' || serviceType === 'car_lockout') {
    return Math.max(12, baseMinutes - 3);
  }
  if (serviceType === 'winch_recovery') {
    return baseMinutes + 4;
  }
  return baseMinutes;
}
