import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChildService {
  constructor(private readonly prisma: PrismaService) {}

  async getGamificationState(childId: string) {
    return this.prisma.gamificationState.findUnique({
      where: { childId },
    });
  }

  async feedPet(childId: string, foodCost: number) {
    const state = await this.prisma.gamificationState.findUnique({
      where: { childId },
    });

    if (!state || state.coins < foodCost) {
      throw new BadRequestException('Bé không đủ xu để mua thức ăn cho Mochi');
    }

    return this.prisma.gamificationState.update({
      where: { childId },
      data: {
        coins: { decrement: foodCost },
        petHunger: { decrement: 20 }, // Decrease hunger (meaning it is full)
        petHappiness: { increment: 15 },
      },
    });
  }

  async playWithPet(childId: string) {
    return this.prisma.gamificationState.update({
      where: { childId },
      data: {
        petHappiness: { increment: 20 },
        petMood: 'excited',
      },
    });
  }
}
