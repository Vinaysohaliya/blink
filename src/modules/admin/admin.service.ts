import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboardStats() {
    const [usersCount, cleanersCount, bookingsCount] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.cleaner.count(),
      this.prisma.booking.count(),
    ]);
    return {
      usersCount,
      cleanersCount,
      bookingsCount,
    };
  }
}
