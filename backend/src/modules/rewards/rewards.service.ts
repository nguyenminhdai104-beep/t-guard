import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RequestRewardDto, DecideRewardDto } from './dto/rewards.dto';
import { RewardStatus } from '@prisma/client';

@Injectable()
export class RewardsService {
  constructor(private readonly prisma: PrismaService) {}

  async requestReward(childId: string, dto: RequestRewardDto) {
    const state = await this.prisma.gamificationState.findUnique({
      where: { childId },
    });

    if (!state || state.coins < dto.costCoins) {
      throw new BadRequestException('Bé không đủ xu để đổi phần thưởng này');
    }

    // Deduct coins immediately and create request
    await this.prisma.gamificationState.update({
      where: { childId },
      data: { coins: { decrement: dto.costCoins } },
    });

    // We first see if a Reward template exists, if not we create it
    let reward = await this.prisma.reward.findFirst({
      where: { title: dto.title, costCoins: dto.costCoins },
    });

    if (!reward) {
      reward = await this.prisma.reward.create({
        data: { title: dto.title, costCoins: dto.costCoins },
      });
    }

    return this.prisma.rewardRequest.create({
      data: {
        childId,
        rewardId: reward.id,
        status: RewardStatus.REQUESTED,
      },
    });
  }

  async decideReward(id: string, dto: DecideRewardDto) {
    const request = await this.prisma.rewardRequest.findUnique({
      where: { id },
      include: { reward: true },
    });

    if (!request) {
      throw new NotFoundException('Không tìm thấy yêu cầu phần thưởng này');
    }

    if (request.status !== RewardStatus.REQUESTED) {
      throw new BadRequestException('Yêu cầu này đã được xử lý rồi');
    }

    // If parent rejects, refund the coins
    if (dto.status === RewardStatus.DENIED) {
      await this.prisma.gamificationState.update({
        where: { childId: request.childId },
        data: { coins: { increment: request.reward.costCoins } },
      });
    }

    return this.prisma.rewardRequest.update({
      where: { id },
      data: { status: dto.status },
    });
  }

  async getPendingRequests(childId?: string) {
    return this.prisma.rewardRequest.findMany({
      where: {
        status: RewardStatus.REQUESTED,
        ...(childId ? { childId } : {}),
      },
      include: {
        child: { select: { id: true, name: true } },
        reward: true,
      },
    });
  }
}
