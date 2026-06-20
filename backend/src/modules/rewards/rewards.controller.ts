import { Controller, Post, Put, Get, Param, Body, UseGuards } from '@nestjs/common';
import { RewardsService } from './rewards.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequestRewardDto, DecideRewardDto } from './dto/rewards.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/rewards')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RewardsController {
  constructor(private readonly rewardsService: RewardsService) {}

  @Post('request')
  @Roles(UserRole.CHILD)
  async requestReward(
    @CurrentUser() user: { id: string },
    @Body() dto: RequestRewardDto,
  ) {
    return this.rewardsService.requestReward(user.id, dto);
  }

  @Put('requests/:id')
  @Roles(UserRole.PARENT, UserRole.ADMIN)
  async decideReward(
    @Param('id') id: string,
    @Body() dto: DecideRewardDto,
  ) {
    return this.rewardsService.decideReward(id, dto);
  }

  @Get('pending')
  @Roles(UserRole.PARENT, UserRole.ADMIN)
  async getPendingRequests() {
    return this.rewardsService.getPendingRequests();
  }
}
