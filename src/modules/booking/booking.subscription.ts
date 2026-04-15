import { Args, Resolver, Subscription } from '@nestjs/graphql';
import { Booking } from './booking.model';
import { PubSub } from 'graphql-subscriptions';

export const PUB_SUB = 'PUB_SUB';

@Resolver(() => Booking)
export class BookingSubscriptionResolver {
  constructor() {
    // TODO: Replace with RedisPubSub when Redis transport is configured
  }

  @Subscription(() => Booking, {
    name: 'bookingUpdated',
    filter: (payload: { bookingUpdated?: { id?: string } }, variables: { bookingId?: string }) =>
      payload.bookingUpdated?.id === variables.bookingId,
  })
  bookingUpdated(@Args('bookingId') _bookingId: string) {
    return new PubSub().asyncIterator('BOOKING_UPDATED');
  }
}
