import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ChildService } from './child.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '@prisma/client';

@Controller('v1/child')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CHILD)
export class ChildController {
  constructor(private readonly childService: ChildService) {}

  @Get('gamification')
  async getGamificationState(@CurrentUser() user: { id: string }) {
    return this.childService.getGamificationState(user.id);
  }

  @Post('pet/feed')
  async feedPet(
    @CurrentUser() user: { id: string },
    @Body('foodCost') foodCost: number,
  ) {
    return this.childService.feedPet(user.id, foodCost);
  }

  @Post('pet/play')
  async playWithPet(@CurrentUser() user: { id: string }) {
    return this.childService.playWithPet(user.id);
  }
}
