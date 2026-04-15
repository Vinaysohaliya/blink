import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

@InputType()
export class VerifyOtpInput {
  @Field()
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number format' })
  phone!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  @Length(4, 6)
  code!: string;
}
