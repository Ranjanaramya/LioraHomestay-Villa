import { Injectable, BadRequestException } from '@nestjs/common';
import { CheckAvailabilityDto, AvailabilityResult } from './dto/check-availability.dto';

@Injectable()
export class AvailabilityService {
  private readonly defaultRooms = [
    { id: '1', name: 'The Ocean Pavilion', slug: 'the-ocean-pavilion', pricePerNight: 320, maxGuests: 3, totalUnits: 4 },
    { id: '2', name: 'Garden Courtyard Suite', slug: 'garden-courtyard-suite', pricePerNight: 240, maxGuests: 2, totalUnits: 6 },
    { id: '3', name: 'Cinnamon Valley Villa', slug: 'cinnamon-valley-villa', pricePerNight: 460, maxGuests: 4, totalUnits: 3 },
    { id: '4', name: 'Palm Canopy Penthouse', slug: 'palm-canopy-penthouse', pricePerNight: 550, maxGuests: 2, totalUnits: 2 },
    { id: '5', name: 'Heritage Verandah Suite', slug: 'heritage-verandah-suite', pricePerNight: 280, maxGuests: 3, totalUnits: 4 },
  ];

  async check(dto: CheckAvailabilityDto): Promise<AvailabilityResult> {
    const { checkIn, checkOut, guests, roomSlug } = dto;

    if (!checkIn || !checkOut) {
      throw new BadRequestException('Check-in and check-out dates are required.');
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      throw new BadRequestException('Invalid date format provided.');
    }

    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      throw new BadRequestException('Check-out date must be after check-in date.');
    }

    const guestCount = Number(guests) || 2;

    const filteredRooms = roomSlug && roomSlug !== 'all'
      ? this.defaultRooms.filter((r) => r.slug === roomSlug)
      : this.defaultRooms.filter((r) => r.maxGuests >= guestCount);

    const targetRoom = filteredRooms[0] || this.defaultRooms[0];
    const estimatedTotal = targetRoom.pricePerNight * nights;

    return {
      isAvailable: true,
      status: 'Available',
      nights,
      checkIn,
      checkOut,
      roomType: roomSlug && roomSlug !== 'all' ? targetRoom.name : 'Multiple Suites Available',
      estimatedTotalUsd: estimatedTotal,
      availableRooms: filteredRooms.map((r) => ({
        id: r.id,
        name: r.name,
        slug: r.slug,
        pricePerNight: r.pricePerNight,
        availableCount: r.totalUnits,
      })),
      message: `We have luxury suites and pavilions available for your selected dates (${nights} night${nights > 1 ? 's' : ''}).`,
    };
  }
}
