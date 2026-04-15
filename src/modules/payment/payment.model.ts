import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import { PaymentStatus } from '../../common/enums/payment-status.enum';
import { GraphQLISODateTime } from '@nestjs/graphql';

@ObjectType()
export class Payment {
  @Field(() => ID)
  id!: string;

  @Field()
  bookingId!: string;

  @Field()
  razorpayOrderId!: string;

  @Field({ nullable: true })
  razorpayPaymentId?: string | null;

  @Field(() => Float)
  amount!: number;

  @Field(() => PaymentStatus)
  status!: PaymentStatus;

  @Field({ nullable: true })
  method?: string | null;

  @Field({ nullable: true })
  failureReason?: string | null;

  @Field({ nullable: true })
  refundId?: string | null;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date;
}

@ObjectType()
export class PaymentOrder {
  @Field()
  razorpayOrderId!: string;

  @Field(() => Float)
  amount!: number;

  @Field()
  currency!: string;
}
