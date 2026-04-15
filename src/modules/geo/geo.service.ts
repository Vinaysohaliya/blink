import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class GeoService {
  private readonly logger = new Logger(GeoService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findNearestAvailableCleaner(
    lat: number,
    lng: number,
    excludeIds: string[] = [],
  ): Promise<{ id: string; userId: string; currentLat: number; currentLng: number } | null> {
    const radiusSteps = [3, 7, 15]; // km

    for (const radiusKm of radiusSteps) {
      // TODO: Use PostGIS when schema has geography columns
      // For now use simple lat/lng bounding box approximation
      const latDelta = radiusKm / 111; // ~111km per degree
      const lngDelta = radiusKm / (111 * Math.cos((lat * Math.PI) / 180));

      const cleaners = await this.prisma.cleaner.findMany({
        where: {
          isAvailable: true,
          isVerified: true,
          id: excludeIds.length > 0 ? { notIn: excludeIds } : undefined,
          currentLat: { not: null, gte: lat - latDelta, lte: lat + latDelta },
          currentLng: { not: null, gte: lng - lngDelta, lte: lng + lngDelta },
        },
        take: 1,
      });

      if (cleaners.length > 0) {
        this.logger.log(`Cleaner found within ${radiusKm}km radius`);
        const c = cleaners[0];
        return c.currentLat != null && c.currentLng != null
          ? { id: c.id, userId: c.userId, currentLat: c.currentLat, currentLng: c.currentLng }
          : null;
      }

      this.logger.warn(`No cleaner found within ${radiusKm}km — expanding radius...`);
    }

    return null;
  }
}
