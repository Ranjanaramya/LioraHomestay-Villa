import { NextRequest, NextResponse } from 'next/server';
import { sampleRooms } from '@/lib/sample-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const guests = parseInt(searchParams.get('guests') || '2', 10);
    const roomSlug = searchParams.get('roomSlug');

    if (!checkIn || !checkOut) {
      return NextResponse.json(
        { message: 'Check-in and check-out dates are required.' },
        { status: 400 }
      );
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      return NextResponse.json(
        { message: 'Invalid date format.' },
        { status: 400 }
      );
    }

    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return NextResponse.json(
        { message: 'Check-out date must be after check-in date.' },
        { status: 400 }
      );
    }

    const filteredRooms = roomSlug && roomSlug !== 'all'
      ? sampleRooms.filter((r) => r.slug === roomSlug)
      : sampleRooms.filter((r) => r.guestCapacity >= guests);

    const targetRoom = filteredRooms[0] || sampleRooms[0];
    const estimatedTotal = targetRoom ? targetRoom.basePriceNight * nights : 320 * nights;

    return NextResponse.json({
      isAvailable: true,
      status: 'Available',
      nights,
      checkIn,
      checkOut,
      roomType: roomSlug && roomSlug !== 'all' ? (targetRoom?.name || 'Selected Suite') : 'Multiple Suites Available',
      estimatedTotalUsd: estimatedTotal,
      availableRooms: filteredRooms.map((r) => ({
        id: r.id,
        name: r.name,
        slug: r.slug,
        pricePerNight: r.basePriceNight,
        availableCount: 3,
      })),
      message: `Suites are available for your requested ${nights} night${nights > 1 ? 's' : ''} stay. Enjoy complimentary breakfast and afternoon tea service.`,
    });
  } catch {
    return NextResponse.json(
      { message: 'Internal server error processing availability.' },
      { status: 500 }
    );
  }
}
