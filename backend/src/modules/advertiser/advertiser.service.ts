import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCampaignDto, DepositDto } from './dto/advertiser.dto';
import { CampaignStatus } from '@prisma/client';

@Injectable()
export class AdvertiserService {
  constructor(private readonly prisma: PrismaService) {}

  async createCampaign(advertiserId: string, dto: CreateCampaignDto) {
    if (dto.dailyBudget > dto.budget) {
      throw new BadRequestException('Ngân sách hàng ngày phải nhỏ hơn hoặc bằng tổng ngân sách');
    }

    return this.prisma.adCampaign.create({
      data: {
        advertiserId,
        name: dto.name,
        budget: dto.budget,
        dailyBudget: dto.dailyBudget,
        targetAgeStart: dto.targetAgeStart,
        targetAgeEnd: dto.targetAgeEnd,
        keywords: dto.keywords,
        status: CampaignStatus.PENDING,
      },
    });
  }

  async getCampaigns(advertiserId: string) {
    return this.prisma.adCampaign.findMany({
      where: { advertiserId },
      include: { creatives: true },
    });
  }

  async depositFunds(advertiserId: string, dto: DepositDto) {
    const referenceCode = 'DEP_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    return this.prisma.advertiserTransaction.create({
      data: {
        advertiserId,
        type: 'deposit',
        amount: dto.amount,
        method: dto.method,
        status: 'success', // Auto success for simulation
        referenceCode,
      },
    });
  }

  async getTransactions(advertiserId: string) {
    return this.prisma.advertiserTransaction.findMany({
      where: { advertiserId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
