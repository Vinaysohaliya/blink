import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../enums/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles?.length) return true;

    const ctx = GqlExecutionContext.create(context);
    const { user } = ctx.getContext().req;
    if (!user) throw new ForbiddenException('Access denied');

    const hasRole = requiredRoles.some((role: Role) => user.role === role);
    if (!hasRole) throw new ForbiddenException('Insufficient permissions');
    return true;
  }
}
