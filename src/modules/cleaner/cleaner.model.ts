import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { User } from '../user/user.model';

@ObjectType()
export class Cleaner {
  @Field(() => ID)
  id!: string;

  @Field()
  userId!: string;

  @Field(() => User)
  user!: User;

  @Field()
  isAvailable!: boolean;

  @Field()
  isVerified!: boolean;

  @Field(() => Float, { nullable: true })
  currentLat?: number | null;

  @Field(() => Float, { nullable: true })
  currentLng?: number | null;

  @Field(() => Float)
  rating!: number;

  @Field(() => Int)
  totalJobs!: number;
}
