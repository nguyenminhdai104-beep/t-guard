import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreateThread(threadId: string) {
    let thread = await this.prisma.chatThread.findUnique({
      where: { id: threadId },
    });
    if (!thread) {
      thread = await this.prisma.chatThread.create({
        data: { id: threadId, type: 'DIRECT' },
      });
    }
    return thread;
  }

  async getMessages(threadId: string) {
    await this.getOrCreateThread(threadId);
    return this.prisma.chatMessage.findMany({
      where: { threadId },
      orderBy: { timestamp: 'asc' },
    });
  }

  async sendMessage(
    threadId: string,
    senderId: string,
    senderRole: string,
    senderName: string,
    text: string,
  ) {
    await this.getOrCreateThread(threadId);
    return this.prisma.chatMessage.create({
      data: {
        threadId,
        senderId,
        senderRole,
        senderName,
        text,
      },
    });
  }

  async getAllMessages() {
    return this.prisma.chatMessage.findMany({
      orderBy: { timestamp: 'asc' },
    });
  }
}
