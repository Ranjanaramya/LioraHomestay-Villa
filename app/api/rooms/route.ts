import { NextResponse } from 'next/server';
import { sampleRooms } from '@/lib/sample-data';

export async function GET() {
  return NextResponse.json({
    data: sampleRooms,
    total: sampleRooms.length,
  });
}
