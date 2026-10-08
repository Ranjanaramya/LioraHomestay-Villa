import { Injectable, BadRequestException } from '@nestjs/common';

export class CreateEnquiryDto {
  name: string;
  email: string;
  phone?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug: string;
  roomName?: string;
  specialRequests?: string;
  travellerType?: 'local' | 'international' | 'couple' | 'family' | 'solo' | 'business';
}

export interface EnquiryResponse {
  success: boolean;
  referenceId: string;
  message: string;
  enquiryDetails: {
    name: string;
    email: string;
    roomName: string;
    dates: string;
    guests: number;
    estimatedTotalUsd?: number;
  };
}

@Injectable()
export class EnquiryService {
  async processEnquiry(dto: CreateEnquiryDto): Promise<EnquiryResponse> {
    if (!dto.name || !dto.email || !dto.checkIn || !dto.checkOut) {
      throw new BadRequestException('Please complete all required fields (Name, Email, Check-in, Check-out).');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dto.email)) {
      throw new BadRequestException('Please provide a valid email address.');
    }

    const checkIn = new Date(dto.checkIn);
    const checkOut = new Date(dto.checkOut);
    if (checkOut <= checkIn) {
      throw new BadRequestException('Check-out date must follow your check-in date.');
    }

    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const randomRef = 'AYR-' + Math.floor(100000 + Math.random() * 900000);

    return {
      success: true,
      referenceId: randomRef,
      message: `Ayubowan! Your reservation enquiry for ${dto.roomName || 'Aura Ceylon Suite'} has been received. Our guest hospitality team will review availability and confirm your itinerary within 6 hours.`,
      enquiryDetails: {
        name: dto.name,
        email: dto.email,
        roomName: dto.roomName || 'Boutique Room / Suite',
        dates: `${dto.checkIn} to ${dto.checkOut} (${nights} night${nights > 1 ? 's' : ''})`,
        guests: dto.guests || 2,
      },
    };
  }
}
