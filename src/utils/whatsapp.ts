const WHATSAPP_NUMBER = '918384880133';

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(getWhatsAppUrl(message), '_blank');
}

export function buildBookingMessage(params: {
  service?: string;
  vehicle?: string;
  date?: string;
  pickup?: string;
  drop?: string;
  name?: string;
  phone?: string;
  extra?: string;
}): string {
  const lines = ['Hi, I would like to book a ride with Mannu Tour and Travels.'];
  if (params.service) lines.push(`Service: ${params.service}`);
  if (params.vehicle) lines.push(`Vehicle: ${params.vehicle}`);
  if (params.date) lines.push(`Date: ${params.date}`);
  if (params.pickup) lines.push(`Pickup: ${params.pickup}`);
  if (params.drop) lines.push(`Drop: ${params.drop}`);
  if (params.name) lines.push(`Name: ${params.name}`);
  if (params.phone) lines.push(`Phone: ${params.phone}`);
  if (params.extra) lines.push(`Message: ${params.extra}`);
  lines.push('Please confirm availability and fare.');
  return lines.join('\n');
}

export function buildServiceEnquiry(serviceName: string): string {
  return `Hi, I am interested in your ${serviceName} service. Please share more details and availability.`;
}

export function buildVehicleEnquiry(vehicleName: string): string {
  return `Hi, I would like to book a ${vehicleName}. Please share availability and rates.`;
}

export function buildRouteEnquiry(destination: string): string {
  return `Hi, I am interested in a round trip to ${destination} from Mathura. Please share the fare and availability.`;
}

export function buildLocalPackageEnquiry(packageName: string, vehicle: string): string {
  return `Hi, I would like to book the ${packageName} package with ${vehicle}. Please confirm availability and fare.`;
}
