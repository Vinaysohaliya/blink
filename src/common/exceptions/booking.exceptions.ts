import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';

export class BookingNotFoundException extends NotFoundException {
  constructor(bookingId: string) {
    super(`Booking ${bookingId} not found`);
  }
}

export class BookingNotCancellableException extends BadRequestException {
  constructor(bookingId: string, status: string) {
    super(`Booking ${bookingId} cannot be cancelled (status: ${status})`);
  }
}

export class NoCleanerAvailableException extends BadRequestException {
  constructor() {
    super('No cleaner available nearby. Please try again later.');
  }
}

export class BookingAccessDeniedException extends ForbiddenException {
  constructor(bookingId: string) {
    super(`Access denied to booking ${bookingId}`);
  }
}
