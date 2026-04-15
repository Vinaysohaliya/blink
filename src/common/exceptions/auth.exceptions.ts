import { UnauthorizedException } from '@nestjs/common';

export class InvalidOtpException extends UnauthorizedException {
  constructor(phone: string) {
    super(`Invalid or expired OTP for ${phone}`);
  }
}

export class OtpAttemptsExceededException extends UnauthorizedException {
  constructor(phone: string) {
    super(`Too many OTP attempts for ${phone}. Please request a new code.`);
  }
}

export class SmsDeliveryException extends UnauthorizedException {
  constructor(phone: string) {
    super(`Unable to deliver OTP to ${phone}. Please try again later.`);
  }
}
