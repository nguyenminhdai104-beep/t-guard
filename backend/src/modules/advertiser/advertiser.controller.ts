import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { AdvertiserService } from './advertiser.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateCampaignDto, DepositDto } from './dto/advertiser.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/advertiser')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.AD_PARTNER, UserRole.ADMIN)
export class AdvertiserController {
  constructor(private readonly advertiserService: AdvertiserService) {}

  @Post('campaigns')
  async createCampaign(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateCampaignDto,
  ) {
    return this.advertiserService.createCampaign(user.id, dto);
  }

  @Get('campaigns')
  async getCampaigns(@CurrentUser() user: { id: string }) {
    return this.advertiserService.getCampaigns(user.id);
  }

  @Post('deposit')
  async depositFunds(
    @CurrentUser() user: { id: string },
    @Body() dto: DepositDto,
  ) {
    return this.advertiserService.depositFunds(user.id, dto);
  }

  @Get('transactions')
  async getTransactions(@CurrentUser() user: { id: string }) {
    return this.advertiserService.getTransactions(user.id);
  }
}
