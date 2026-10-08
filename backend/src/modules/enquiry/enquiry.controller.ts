import { Controller, Post, Body } from '@nestjs/common';
import { EnquiryService, CreateEnquiryDto, EnquiryResponse } from './enquiry.service';

@Controller('api/enquiries')
export class EnquiryController {
  constructor(private readonly enquiryService: EnquiryService) {}

  @Post()
  async createEnquiry(@Body() body: CreateEnquiryDto): Promise<EnquiryResponse> {
    return this.enquiryService.processEnquiry(body);
  }
}
