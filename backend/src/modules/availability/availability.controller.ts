import { Controller, Get, Query } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { CheckAvailabilityDto, AvailabilityResult } from './dto/check-availability.dto';

@Controller('api/availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @Get()
  async checkAvailability(@Query() query: CheckAvailabilityDto): Promise<AvailabilityResult> {
    return this.availabilityService.check(query);
  }
}
