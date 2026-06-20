import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TriggerSosDto, ResolveSosDto } from './dto/sos.dto';
import { SeverityLevel } from '@prisma/client';

@Injectable()
export class SosService {
  constructor(private readonly prisma: PrismaService) {}

  async triggerSos(childId: string, dto: TriggerSosDto) {
    const alert = await this.prisma.sosAlert.create({
      data: {
        childId,
        latitude: dto.latitude,
        longitude: dto.longitude,
      },
    });

    const child = await this.prisma.user.findUnique({
      where: { id: childId },
      select: { name: true },
    });

    // Create system notification
    await this.prisma.notification.create({
      data: {
        type: 'sos',
        title: 'Báo động SOS khẩn cấp! ⚠️',
        description: `Bé ${child?.name || 'Trẻ em'} đã kích hoạt tín hiệu cầu cứu SOS khẩn cấp.`,
        severity: SeverityLevel.CRITICAL,
      },
    });

    return alert;
  }

  async resolveSos(id: string, dto: ResolveSosDto) {
    const existing = await this.prisma.sosAlert.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Không tìm thấy sự kiện SOS này');
    }

    return this.prisma.sosAlert.update({
      where: { id },
      data: {
        isResolved: dto.isResolved,
        resolvedAt: new Date(),
        resolvedBy: dto.resolvedBy || 'Phụ huynh',
      },
    });
  }

  async getActiveSos() {
    return this.prisma.sosAlert.findMany({
      where: { isResolved: false },
      include: {
        child: { select: { id: true, name: true, phone: true } },
      },
    });
  }
}
