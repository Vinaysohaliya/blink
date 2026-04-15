import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PaymentStatus } from '../../common/enums/payment-status.enum';
import { BookingStatus } from '../../common/enums/booking-status.enum';

@Injectable()
export class PaymentService {
  constructor(private readonly prisma: PrismaService) {}

  async createPaymentOrder(bookingId: string): Promise<{ razorpayOrderId: string; amount: number; currency: string }> {
    const payment = await this.prisma.payment.findFirst({
      where: { bookingId },
    });
    if (!payment) throw new Error('Payment not found');
    // TODO: Call Razorpay API with retry + fallback
    return {
      razorpayOrderId: payment.razorpayOrderId,
      amount: payment.amount,
      currency: 'INR',
    };
  }

  async verifyPayment(bookingId: string, razorpayPaymentId: string, razorpayOrderId: string) {
    return this.prisma.transaction(async (tx) => {
      await tx.payment.updateMany({
        where: { bookingId, razorpayOrderId },
        data: { razorpayPaymentId, status: PaymentStatus.PAID },
      });
      await tx.booking.update({
        where: { id: bookingId },
        data: { status: BookingStatus.PENDING },
      });
      return tx.payment.findFirstOrThrow({
        where: { bookingId },
        include: { booking: true },
      });
    });
  }
}
