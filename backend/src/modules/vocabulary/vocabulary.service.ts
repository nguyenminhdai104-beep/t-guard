import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitQuizDto } from './dto/vocabulary.dto';

@Injectable()
export class VocabularyService {
  constructor(private readonly prisma: PrismaService) {}

  async getTopics() {
    return this.prisma.vocabTopic.findMany({
      include: {
        _count: { select: { words: true } },
      },
    });
  }

  async getWords(topicId: string) {
    const topic = await this.prisma.vocabTopic.findUnique({
      where: { id: topicId },
      include: { words: true },
    });
    if (!topic) {
      throw new NotFoundException('Không tìm thấy chủ đề từ vựng này');
    }
    return topic.words;
  }

  async submitQuiz(childId: string, dto: SubmitQuizDto) {
    const topic = await this.prisma.vocabTopic.findUnique({
      where: { id: dto.topicId },
    });
    if (!topic) {
      throw new NotFoundException('Không tìm thấy chủ đề từ vựng này');
    }

    // Determine coins and XP rewards based on score
    // 100% score = 50 coins, 10 XP; 80% = 30 coins, 5 XP, etc.
    const coinsReward = dto.score >= 100 ? 50 : dto.score >= 80 ? 30 : 10;
    const xpReward = dto.score >= 100 ? 15 : dto.score >= 80 ? 10 : 5;

    // Save vocab progress
    await this.prisma.vocabProgress.upsert({
      where: {
        childId_topicId: { childId, topicId: dto.topicId },
      },
      update: {
        isCompleted: dto.score >= 80,
        score: dto.score,
        lastAttempt: new Date(),
      },
      create: {
        childId,
        topicId: dto.topicId,
        isCompleted: dto.score >= 80,
        score: dto.score,
      },
    });

    // Update child gamification state
    const updatedState = await this.prisma.gamificationState.update({
      where: { childId },
      data: {
        coins: { increment: coinsReward },
        xp: { increment: xpReward },
      },
    });

    // Handle level up (every 100 XP is 1 level)
    const newLevel = Math.floor(updatedState.xp / 100) + 1;
    if (newLevel > updatedState.level) {
      await this.prisma.gamificationState.update({
        where: { childId },
        data: { level: newLevel },
      });
    }

    return {
      score: dto.score,
      coinsEarned: coinsReward,
      xpEarned: xpReward,
      newCoinsBalance: updatedState.coins + coinsReward,
      currentLevel: newLevel,
    };
  }
}
