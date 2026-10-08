// Availability Module
export class CheckAvailabilityDto {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug?: string;
}

export interface AvailabilityResult {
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
