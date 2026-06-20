import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { VocabularyService } from './vocabulary.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { SubmitQuizDto } from './dto/vocabulary.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/vocabulary')
@UseGuards(JwtAuthGuard, RolesGuard)
export class VocabularyController {
  constructor(private readonly vocabularyService: VocabularyService) {}

  @Get('topics')
  @Roles(UserRole.CHILD, UserRole.PARENT, UserRole.ADMIN, UserRole.TEACHER)
  async getTopics() {
    return this.vocabularyService.getTopics();
  }

  @Get('topics/:id/words')
  @Roles(UserRole.CHILD, UserRole.PARENT, UserRole.ADMIN)
  async getWords(@Param('id') id: string) {
    return this.vocabularyService.getWords(id);
  }

  @Post('quiz/submit')
  @Roles(UserRole.CHILD)
  async submitQuiz(
    @CurrentUser() user: { id: string },
    @Body() dto: SubmitQuizDto,
  ) {
    return this.vocabularyService.submitQuiz(user.id, dto);
  }
}
