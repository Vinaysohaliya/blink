import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ServiceType } from '../../../common/enums/service-type.enum';

@InputType()
export class CreateBookingInput {
  @Field(() => ServiceType)
  @IsEnum(ServiceType)
  serviceType!: ServiceType;

  @Field()
  @IsNotEmpty()
  @IsString()
  address!: string;

  @Field(() => Number)
  @IsNumber()
  lat!: number;

  @Field(() => Number)
  @IsNumber()
  lng!: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}
