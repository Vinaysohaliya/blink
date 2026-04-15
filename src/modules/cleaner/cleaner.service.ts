import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CleanerService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.cleaner.findUnique({
      where: { id },
      include: { user: true },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.cleaner.findUnique({
      where: { userId },
      include: { user: true },
    });
  }
}
