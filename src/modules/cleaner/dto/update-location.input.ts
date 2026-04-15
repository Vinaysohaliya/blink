import { Field, InputType } from '@nestjs/graphql';
import { IsNumber } from 'class-validator';

@InputType()
export class UpdateLocationInput {
  @Field(() => Number)
  @IsNumber()
  lat!: number;

  @Field(() => Number)
  @IsNumber()
  lng!: number;
}
