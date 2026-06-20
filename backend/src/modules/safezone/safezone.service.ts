import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSafeZoneDto } from './dto/safezone.dto';

@Injectable()
export class SafeZoneService {
  constructor(private readonly prisma: PrismaService) {}

  async createSafeZone(dto: CreateSafeZoneDto) {
    return this.prisma.safeZone.create({
      data: {
        childId: dto.childId,
        name: dto.name,
        latitude: dto.latitude,
        longitude: dto.longitude,
        radiusMeters: dto.radiusMeters,
        alertOnEnter: dto.alertOnEnter ?? true,
        alertOnExit: dto.alertOnExit ?? true,
      },
    });
  }

  async getSafeZonesForChild(childId: string) {
    return this.prisma.safeZone.findMany({
      where: { childId },
    });
  }

  async deleteSafeZone(id: string) {
    const existing = await this.prisma.safeZone.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy vùng an toàn này');
    }
    return this.prisma.safeZone.delete({
      where: { id },
    });
  }
}
