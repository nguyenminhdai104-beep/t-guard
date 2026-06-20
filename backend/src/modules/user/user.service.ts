import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto, LinkAccountDto } from './dto/user.dto';
import { LinkStatus } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        phone: true,
        name: true,
        role: true,
        avatar: true,
        isActive: true,
        childProfile: true,
        parentProfile: true,
        teacherProfile: true,
        caregiverProfile: true,
        psychologistProfile: true,
      },
    });
    if (!user) {
      throw new NotFoundException('Không tìm thấy thông tin tài khoản');
    }
    return user;
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        name: dto.name,
        phone: dto.phone,
        avatar: dto.avatar,
      },
      select: {
        id: true,
        name: true,
        phone: true,
        avatar: true,
      },
    });
  }

  async createLink(senderId: string, dto: LinkAccountDto) {
    const receiver = await this.prisma.user.findUnique({
      where: { id: dto.receiverId },
    });
    if (!receiver) {
      throw new NotFoundException('Không tìm thấy tài khoản liên kết đích');
    }

    const existing = await this.prisma.accountLink.findFirst({
      where: {
        senderId,
        receiverId: dto.receiverId,
        relationshipType: dto.relationshipType,
      },
    });

    if (existing) {
      throw new BadRequestException('Mối liên kết này đã được tạo trước đó');
    }

    return this.prisma.accountLink.create({
      data: {
        senderId,
        receiverId: dto.receiverId,
        relationshipType: dto.relationshipType,
        status: LinkStatus.LINKED, // Automatically approve links in mock environment
      },
    });
  }

  async getLinks(userId: string) {
    return this.prisma.accountLink.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }],
      },
      include: {
        sender: { select: { id: true, name: true, role: true } },
        receiver: { select: { id: true, name: true, role: true } },
      },
    });
  }
}
