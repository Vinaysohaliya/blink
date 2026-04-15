import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { Payment, PaymentOrder } from './payment.model';
import { PaymentService } from './payment.service';
import { VerifyPaymentInput } from './dto/verify-payment.input';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@Resolver(() => Payment)
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentResolver {
  constructor(private readonly paymentService: PaymentService) {}

  @Mutation(() => PaymentOrder)
  @Roles(Role.CUSTOMER)
  async createPaymentOrder(@Args('bookingId') bookingId: string) {
    return this.paymentService.createPaymentOrder(bookingId);
  }

  @Mutation(() => Payment)
  @Roles(Role.CUSTOMER)
  async verifyPayment(@Args('input') input: VerifyPaymentInput) {
    return this.paymentService.verifyPayment(
      input.bookingId,
      input.razorpayPaymentId,
      input.razorpayOrderId,
    );
  }
}
