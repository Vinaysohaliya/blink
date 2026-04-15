import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { AuthPayload } from './dto/auth-payload.type';
import { SendOtpResult } from './dto/send-otp-result.type';
import { Public } from '../../common/decorators/public.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Mutation(() => SendOtpResult)
  async sendOtp(@Args('phone') phone: string): Promise<SendOtpResult> {
    const result = await this.authService.sendOtp(phone);
    return result;
  }

  @Public()
  @Mutation(() => AuthPayload)
  async verifyOtp(
    @Args('phone') phone: string,
    @Args('code') code: string,
  ): Promise<AuthPayload> {
    return this.authService.verifyOtp(phone, code);
  }

  @Public()
  @Mutation(() => AuthPayload)
  async refreshToken(@Args('token') token: string): Promise<AuthPayload> {
    return this.authService.refreshToken(token);
  }

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Boolean)
  async logout(
    @CurrentUser('sub') userId: string,
    @Args('token', { nullable: true }) token?: string,
  ): Promise<boolean> {
    return this.authService.logout(userId, token);
  }
}
