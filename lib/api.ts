export interface AvailabilityQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug?: string;
}

export interface AvailabilityResponse {
  isAvailable: boolean;
  status: 'Available' | 'Limited Availability' | 'Please Enquire' | 'Not Available';
  nights: number;
  checkIn: string;
  checkOut: string;
  roomType: string;
  estimatedTotalUsd: number;
  availableRooms: Array<{
    id: string;
    name: string;
    slug: string;
    pricePerNight: number;
    availableCount: number;
  }>;
  message: string;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug: string;
  roomName?: string;
  specialRequests?: string;
  travellerType?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export async function checkAvailability(query: AvailabilityQuery): Promise<AvailabilityResponse> {
  const params = new URLSearchParams({
    checkIn: query.checkIn,
    checkOut: query.checkOut,
    guests: query.guests.toString(),
    ...(query.roomSlug ? { roomSlug: query.roomSlug } : {}),
  });

  const res = await fetch(`/api/availability?${params.toString()}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Unable to check availability at this time.');
  }
  return res.json();
}

export async function submitEnquiry(payload: EnquiryPayload) {
  const res = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Unable to submit enquiry. Please verify details and try again.');
  }
  return res.json();
}

export async function submitContact(payload: ContactPayload) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Unable to submit message. Please try again.');
  }
  return res.json();
}
