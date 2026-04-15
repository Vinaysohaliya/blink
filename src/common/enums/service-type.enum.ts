import { registerEnumType } from '@nestjs/graphql';

export enum ServiceType {
  MOPPING = 'MOPPING',
  CLEANING = 'CLEANING',
  BOTH = 'BOTH',
}

registerEnumType(ServiceType, {
  name: 'ServiceType',
});

