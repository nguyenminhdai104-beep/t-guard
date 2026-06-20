import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ParentService {
  constructor(private readonly prisma: PrismaService) {}

  async getLinkedChildren(parentId: string) {
    const links = await this.prisma.accountLink.findMany({
      where: { senderId: parentId, relationshipType: 'CHILD' },
      include: {
        receiver: {
          select: {
            id: true,
            name: true,
            avatar: true,
            childProfile: true,
            gamification: true,
          },
        },
      },
    });
    return links.map(link => link.receiver);
  }

  async getScreentimeLogs(childId: string) {
    return this.prisma.screenTimeLog.findMany({
      where: { childId },
      orderBy: { date: 'desc' },
      take: 30,
    });
  }

  async lockChildDevice(deviceId: string, isLocked: boolean) {
    const device = await this.prisma.device.findUnique({
      where: { id: deviceId },
    });
    if (!device) {
      throw new NotFoundException('Không tìm thấy thiết bị này');
    }
    return this.prisma.device.update({
      where: { id: deviceId },
      data: { isLocked },
    });
  }
}
