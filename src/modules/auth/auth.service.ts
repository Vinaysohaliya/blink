import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { SmsService } from '../sms/sms.service';
import { Role } from '../../common/enums/role.enum';
import { InvalidOtpException, OtpAttemptsExceededException, SmsDeliveryException } from '../../common/exceptions/auth.exceptions';
import * as crypto from 'crypto';

const OTP_EXPIRY_MINUTES = 10;
const MAX_OTP_ATTEMPTS = 3;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly sms: SmsService,
  ) {}

  async sendOtp(phone: string): Promise<{ success: boolean; deliveryMethod: string }> {
    const code = this.generateOtp();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    const existing = await this.prisma.oTP.findFirst({
      where: { phone },
      orderBy: { createdAt: 'desc' },
    });
    if (existing) {
      await this.prisma.oTP.update({
        where: { id: existing.id },
        data: { code, expiresAt, attempts: 0, used: false },
      });
    } else {
      await this.prisma.oTP.create({
        data: { phone, code, expiresAt },
      });
    }

    try {
      await this.sms.send(phone, `Your Blink OTP is: ${code}`);
      return { success: true, deliveryMethod: 'sms' };
    } catch {
      throw new SmsDeliveryException(phone);
    }
  }

  async verifyOtp(phone: string, code: string) {
    return this.prisma.transaction(async (tx) => {
      const otp = await tx.oTP.findFirst({
        where: { phone, used: false },
        orderBy: { createdAt: 'desc' },
      });

      if (!otp || otp.expiresAt < new Date()) {
        throw new InvalidOtpException(phone);
      }
      if (otp.attempts >= MAX_OTP_ATTEMPTS) {
        throw new OtpAttemptsExceededException(phone);
      }
      if (otp.code !== code) {
        await tx.oTP.update({
          where: { id: otp.id },
          data: { attempts: { increment: 1 } },
        });
        throw new InvalidOtpException(phone);
      }

      await tx.oTP.update({
        where: { id: otp.id },
        data: { used: true },
      });

      let user = await tx.user.findUnique({ where: { phone } });
      if (!user) {
        user = await tx.user.create({
          data: { phone, role: Role.CUSTOMER },
        });
      }

      const accessToken = this.jwt.sign(
        { sub: user.id, phone: user.phone, role: user.role },
        { expiresIn: this.config.get<string>('jwt.accessExpiresIn') },
      );
      const refreshToken = crypto.randomBytes(32).toString('hex');
      const refreshExpires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      await tx.refreshToken.create({
        data: {
          userId: user.id,
          token: refreshToken,
          expiresAt: refreshExpires,
        },
      });

      return {
        accessToken,
        refreshToken,
        user: { ...user, role: user.role as Role },
      };
    });
  }

  async refreshToken(token: string) {
    return this.prisma.transaction(async (tx) => {
      const rt = await tx.refreshToken.findUnique({
        where: { token },
        include: { user: true },
      });

      if (!rt || rt.expiresAt < new Date()) {
        throw new InvalidOtpException('refresh');
      }

      await tx.refreshToken.delete({ where: { id: rt.id } });

      const newAccessToken = this.jwt.sign(
        { sub: rt.user.id, phone: rt.user.phone, role: rt.user.role },
        { expiresIn: this.config.get<string>('jwt.accessExpiresIn') },
      );
      const newRefreshToken = crypto.randomBytes(32).toString('hex');
      const refreshExpires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      await tx.refreshToken.create({
        data: {
          userId: rt.user.id,
          token: newRefreshToken,
          expiresAt: refreshExpires,
        },
      });

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        user: { ...rt.user, role: rt.user.role as Role },
      };
    });
  }

  async logout(userId: string, token?: string): Promise<boolean> {
    if (token) {
      await this.prisma.refreshToken.deleteMany({ where: { token } });
    } else {
      await this.prisma.refreshToken.deleteMany({ where: { userId: userId } });
    }
    return true;
  }

  private generateOtp(): string {
    return String(Math.floor(100000 + Math.random() * 900000));
  }
}
