import { Controller, Post, Body } from '@nestjs/common';
import { ContactService, CreateContactDto, ContactResponse } from './contact.service';

@Controller('api/contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  async submitContact(@Body() body: CreateContactDto): Promise<ContactResponse> {
    return this.contactService.handleContact(body);
  }
}
