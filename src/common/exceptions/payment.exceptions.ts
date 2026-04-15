import { BadRequestException } from '@nestjs/common';

export class PaymentGatewayUnavailableException extends BadRequestException {
  constructor(bookingId: string) {
    super(`Payment service temporarily unavailable for booking ${bookingId}. Please retry.`);
  }
}

export class PaymentVerificationFailedException extends BadRequestException {
  constructor(bookingId: string) {
    super(`Payment verification failed for booking ${bookingId}`);
  }
}
