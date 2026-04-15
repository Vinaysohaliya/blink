import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Role } from '../../common/enums/role.enum';

@ObjectType()
export class User {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  phone!: string;

  @Field(() => String, { nullable: true })
  name?: string | null;

  @Field(() => String, { nullable: true })
  email?: string | null;

  @Field(() => Role)
  role!: Role;
}

