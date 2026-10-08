import { Module } from '@nestjs/common';
import { AvailabilityModule } from './modules/availability/availability.module';
import { EnquiryModule } from './modules/enquiry/enquiry.module';
import { ContactModule } from './modules/contact/contact.module';
import { BookingModule } from './modules/booking/booking.module';

@Module({
  imports: [
    AvailabilityModule,
    EnquiryModule,
    ContactModule,
    BookingModule,
  ],
})
export class AppModule {}
