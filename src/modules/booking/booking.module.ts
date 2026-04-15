import { Module } from '@nestjs/common';
import { BookingResolver } from './booking.resolver';
import { BookingService } from './booking.service';
import { BookingSubscriptionResolver } from './booking.subscription';

@Module({
  providers: [BookingResolver, BookingService, BookingSubscriptionResolver],
  exports: [BookingService],
})
export class BookingModule {}
