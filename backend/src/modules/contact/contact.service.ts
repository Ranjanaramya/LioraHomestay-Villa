import { Injectable, BadRequestException } from '@nestjs/common';

export class CreateContactDto {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  ticketId: string;
}

@Injectable()
export class ContactService {
  async handleContact(dto: CreateContactDto): Promise<ContactResponse> {
    if (!dto.name || !dto.email || !dto.message) {
      throw new BadRequestException('Please complete your name, email, and message.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dto.email)) {
      throw new BadRequestException('Please provide a valid email address.');
    }

    const ticketId = 'MSG-' + Math.floor(10000 + Math.random() * 90000);

    return {
      success: true,
      message: 'Thank you for reaching out to Aura Ceylon. Our guest concierge will be in touch with you shortly.',
      ticketId,
    };
  }
}
