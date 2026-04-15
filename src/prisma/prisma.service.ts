import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  /**
   * Helper to enforce interactive transactions everywhere.
   * Usage: this.prismaService.transaction((tx) => { ... })
   */
  async transaction<T>(fn: (tx: PrismaClient) => Promise<T>): Promise<T> {
    // Prisma interactive transaction - tx has same API as PrismaClient
    return this.$transaction(fn as (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<unknown>) as Promise<T>;
  }
}

