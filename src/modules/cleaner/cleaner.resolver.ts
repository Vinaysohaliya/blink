import { Query, Resolver, ResolveField, Parent } from '@nestjs/graphql';
import { Cleaner } from './cleaner.model';
import { CleanerService } from './cleaner.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Role } from '../../common/enums/role.enum';

@Resolver(() => Cleaner)
@UseGuards(JwtAuthGuard, RolesGuard)
export class CleanerResolver {
  constructor(private readonly cleanerService: CleanerService) {}

  @Query(() => Cleaner, { nullable: true })
  @Roles(Role.CLEANER, Role.ADMIN)
  async myCleanerProfile(@CurrentUser('sub') userId: string) {
    return this.cleanerService.findByUserId(userId);
  }

  @ResolveField()
  user(@Parent() cleaner: { user?: unknown }) {
    return cleaner.user;
  }
}
