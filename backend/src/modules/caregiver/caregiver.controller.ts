import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';
import { CaregiverService } from './caregiver.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CheckInDto, CheckOutDto, CreateDiaryEntryDto } from './dto/caregiver.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/caregiver')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.NANNY, UserRole.ADMIN)
export class CaregiverController {
  constructor(private readonly caregiverService: CaregiverService) {}

  @Post('check-in')
  async checkIn(
    @CurrentUser() user: { id: string },
    @Body() dto: CheckInDto,
  ) {
    return this.caregiverService.checkIn(user.id, dto);
  }

  @Post('check-out')
  async checkOut(
    @CurrentUser() user: { id: string },
    @Body() dto: CheckOutDto,
  ) {
    return this.caregiverService.checkOut(user.id, dto);
  }

  @Post('diary')
  async createDiaryEntry(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateDiaryEntryDto,
  ) {
    return this.caregiverService.createDiaryEntry(user.id, dto);
  }

  @Get('diary/child/:childId')
  @Roles(UserRole.NANNY, UserRole.PARENT, UserRole.ADMIN)
  async getDiaryForChild(@Param('childId') childId: string) {
    return this.caregiverService.getDiaryForChild(childId);
  }
}
