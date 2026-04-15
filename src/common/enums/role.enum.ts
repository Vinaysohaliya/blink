import { registerEnumType } from '@nestjs/graphql';

export enum Role {
  CUSTOMER = 'CUSTOMER',
  CLEANER = 'CLEANER',
  ADMIN = 'ADMIN',
}

registerEnumType(Role, {
  name: 'Role',
});

