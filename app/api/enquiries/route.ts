import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, checkIn, checkOut, guests, roomSlug, roomName, specialRequests } = body;

    if (!name || !email || !checkIn || !checkOut) {
      return NextResponse.json(
        { message: 'Please provide name, email, check-in and check-out dates.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { message: 'Check-out date must follow check-in date.' },
        { status: 400 }
      );
    }

    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    const referenceId = 'AYR-' + Math.floor(100000 + Math.random() * 900000);

    return NextResponse.json({
      success: true,
      referenceId,
      message: `Ayubowan! We have received your reservation enquiry for ${roomName || 'Aura Ceylon'}. Our team will review availability and contact you at ${email} within 6 hours.`,
      enquiryDetails: {
        name,
        email,
        phone: phone || 'Not provided',
        roomName: roomName || 'Selected Accommodation',
        dates: `${checkIn} to ${checkOut} (${nights} night${nights > 1 ? 's' : ''})`,
        guests: guests || 2,
        specialRequests: specialRequests || 'None',
      },
    });
  } catch {
    return NextResponse.json(
      { message: 'Error processing enquiry.' },
      { status: 500 }
    );
  }
}
