import { Args, Mutation, Query, Resolver, Field, ObjectType } from '@nestjs/graphql';
import { Booking } from './booking.model';
import { BookingService } from './booking.service';
import { CreateBookingInput } from './dto/create-booking.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Role } from '../../common/enums/role.enum';
import { BookingStatus } from '../../common/enums/booking-status.enum';

@ObjectType()
class PageInfo {
  @Field()
  page!: number;

  @Field()
  limit!: number;

  @Field()
  total!: number;

  @Field()
  totalPages!: number;
}

@ObjectType()
class BookingConnection {
  @Field(() => [Booking])
  items!: Booking[];

  @Field(() => PageInfo)
  meta!: PageInfo;
}

@Resolver(() => Booking)
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingResolver {
  constructor(private readonly bookingService: BookingService) {}

  @Query(() => BookingConnection)
  @Roles(Role.CUSTOMER, Role.CLEANER, Role.ADMIN)
  async myBookings(
    @CurrentUser('sub') userId: string,
    @Args('status', { nullable: true }) status?: BookingStatus,
    @Args('page', { defaultValue: 1 }) page?: number,
    @Args('limit', { defaultValue: 20 }) limit?: number,
  ) {
    return this.bookingService.findMyBookings(userId, status, page, limit);
  }

  @Query(() => Booking)
  @Roles(Role.CUSTOMER, Role.CLEANER, Role.ADMIN)
  async booking(@Args('id') id: string) {
    return this.bookingService.findById(id);
  }

  @Mutation(() => Booking)
  @Roles(Role.CUSTOMER)
  async createBooking(
    @CurrentUser('sub') userId: string,
    @Args('input') input: CreateBookingInput,
  ) {
    return this.bookingService.createBooking(input, userId);
  }
}
