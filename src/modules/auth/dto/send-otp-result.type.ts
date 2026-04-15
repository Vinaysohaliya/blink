import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class SendOtpResult {
  @Field()
  success!: boolean;

  @Field()
  deliveryMethod!: string;

  @Field({ nullable: true })
  message?: string;
}
