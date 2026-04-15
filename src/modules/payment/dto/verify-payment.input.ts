import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class VerifyPaymentInput {
  @Field()
  @IsNotEmpty()
  @IsString()
  bookingId!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  razorpayPaymentId!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  razorpayOrderId!: string;
}
