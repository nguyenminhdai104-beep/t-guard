import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('v1/chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('threads/:threadId/messages')
  async getMessages(@Param('threadId') threadId: string) {
    return this.chatService.getMessages(threadId);
  }

  @Get('messages')
  async getAllMessages() {
    return this.chatService.getAllMessages();
  }

  @Post('threads/:threadId/messages')
  async sendMessage(
    @Param('threadId') threadId: string,
    @CurrentUser() user: { id: string },
    @Body('senderRole') senderRole: string,
    @Body('senderName') senderName: string,
    @Body('text') text: string,
  ) {
    return this.chatService.sendMessage(
      threadId,
      user.id,
      senderRole,
      senderName,
      text,
    );
  }
}
