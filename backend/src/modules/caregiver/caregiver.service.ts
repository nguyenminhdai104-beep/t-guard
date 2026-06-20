import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CheckInDto, CheckOutDto, CreateDiaryEntryDto } from './dto/caregiver.dto';

@Injectable()
export class CaregiverService {
  constructor(private readonly prisma: PrismaService) {}

  async checkIn(nannyId: string, dto: CheckInDto) {
    return this.prisma.checkInOutLog.create({
      data: {
        nannyId,
        childId: dto.childId,
        type: 'check-in',
        latitude: dto.latitude,
        longitude: dto.longitude,
      },
    });
  }

  async checkOut(nannyId: string, dto: CheckOutDto) {
    return this.prisma.checkInOutLog.create({
      data: {
        nannyId,
        childId: dto.childId,
        type: 'check-out',
        latitude: dto.latitude,
        longitude: dto.longitude,
        receiverName: dto.receiverName,
        receiverSignature: dto.receiverSignature || 'signature_url_placeholder',
      },
    });
  }

  async createDiaryEntry(nannyId: string, dto: CreateDiaryEntryDto) {
    return this.prisma.careDiaryEvent.create({
      data: {
        nannyId,
        childId: dto.childId,
        type: dto.type,
        title: dto.title,
        details: dto.details,
        mediaUrl: dto.mediaUrl,
      },
    });
  }

  async getDiaryForChild(childId: string) {
    return this.prisma.careDiaryEvent.findMany({
      where: { childId },
      orderBy: { timestamp: 'desc' },
      include: {
        nanny: { select: { name: true } },
      },
    });
  }
}
