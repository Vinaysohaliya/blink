import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { ServiceType } from '../../common/enums/service-type.enum';
import { PaymentStatus } from '../../common/enums/payment-status.enum';
import { BookingNotFoundException } from '../../common/exceptions/booking.exceptions';
import { CreateBookingInput } from './dto/create-booking.input';

const PRICING: Record<ServiceType, number> = {
  [ServiceType.MOPPING]: 299,
  [ServiceType.CLEANING]: 399,
  [ServiceType.BOTH]: 599,
};

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  async createBooking(input: CreateBookingInput, customerId: string) {
    return this.prisma.transaction(async (tx) => {
      const amount = PRICING[input.serviceType];

      const booking = await tx.booking.create({
        data: {
          customerId,
          serviceType: input.serviceType,
          address: input.address,
          lat: input.lat,
          lng: input.lng,
          notes: input.notes,
          amount,
          status: BookingStatus.PAYMENT_PENDING,
        },
      });

      await tx.payment.create({
        data: {
          bookingId: booking.id,
          razorpayOrderId: `temp_${booking.id}`,
          amount,
          status: PaymentStatus.PENDING,
        },
      });

      return tx.booking.findUniqueOrThrow({
        where: { id: booking.id },
        include: { customer: true, payment: true },
      });
    });
  }

  async findById(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: { customer: true, cleaner: { include: { user: true } }, payment: true },
    });
    if (!booking) throw new BookingNotFoundException(id);
    return booking;
  }

  async findMyBookings(userId: string, status?: BookingStatus, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const where = { customerId: userId, ...(status && { status }) };

    const [items, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        include: { customer: true, cleaner: { include: { user: true } }, payment: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.booking.count({ where }),
    ]);

    return {
      items,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
}
