import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { ServiceType } from '../../common/enums/service-type.enum';
import { User } from '../user/user.model';
import { Cleaner } from '../cleaner/cleaner.model';
import { GraphQLISODateTime } from '@nestjs/graphql';

@ObjectType()
export class Booking {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  customerId!: string;

  @Field(() => User)
  customer!: User;

  @Field(() => String, { nullable: true })
  cleanerId?: string | null;

  @Field(() => Cleaner, { nullable: true })
  cleaner?: Cleaner | null;

  @Field(() => ServiceType)
  serviceType!: ServiceType;

  @Field(() => BookingStatus)
  status!: BookingStatus;

  @Field(() => String)
  address!: string;

  @Field(() => Float)
  lat!: number;

  @Field(() => Float)
  lng!: number;

  @Field(() => GraphQLISODateTime, { nullable: true })
  scheduledAt?: Date | null;

  @Field(() => GraphQLISODateTime, { nullable: true })
  startedAt?: Date | null;

  @Field(() => GraphQLISODateTime, { nullable: true })
  completedAt?: Date | null;

  @Field(() => GraphQLISODateTime, { nullable: true })
  cancelledAt?: Date | null;

  @Field(() => String, { nullable: true })
  cancelReason?: string | null;

  @Field(() => String, { nullable: true })
  notes?: string | null;

  @Field(() => Float)
  amount!: number;

  @Field(() => Int, { nullable: true })
  rating?: number | null;

  @Field(() => String, { nullable: true })
  review?: string | null;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date;
}
