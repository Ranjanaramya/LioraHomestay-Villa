import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message, subject } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Please complete your name, email, and message.' },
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

    const ticketId = 'MSG-' + Math.floor(10000 + Math.random() * 90000);

    return NextResponse.json({
      success: true,
      ticketId,
      message: `Thank you, ${name}. Your message has been routed to our guest concierge team. We will respond to ${email} promptly.`,
      summary: {
        subject: subject || 'General Inquiry',
        phone: phone || 'N/A',
      },
    });
  } catch {
    return NextResponse.json(
      { message: 'Error submitting contact form.' },
      { status: 500 }
    );
  }
}
