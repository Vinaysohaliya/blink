import { Query, Resolver } from '@nestjs/graphql';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AdminService } from './admin.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@ObjectType()
class DashboardStats {
  @Field(() => Int)
  usersCount!: number;

  @Field(() => Int)
  cleanersCount!: number;

  @Field(() => Int)
  bookingsCount!: number;
}

@Resolver()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminResolver {
  constructor(private readonly adminService: AdminService) {}

  @Query(() => DashboardStats)
  async dashboardStats() {
    return this.adminService.getDashboardStats();
  }
}
