import { Module } from '@nestjs/common';
// TODO: Add BullMQ when @nestjs/bullmq is installed
// import { BullModule } from '@nestjs/bullmq';
// import { BookingDispatchJob } from './booking-dispatch.job';
// import { BookingAutocancelJob } from './booking-autocancel.job';
// import { PaymentRetryJob } from './payment-retry.job';
// import { NotificationJob } from './notification.job';

@Module({
  // imports: [
  //   BullModule.registerQueue(
  //     { name: 'booking-dispatch' },
  //     { name: 'booking-autocancel' },
  //     { name: 'payment-retry' },
  //     { name: 'notification' },
  //   ),
  // ],
  // providers: [BookingDispatchJob, BookingAutocancelJob, PaymentRetryJob, NotificationJob],
})
export class JobsModule {}
