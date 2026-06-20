import { Controller, Post, Get, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { SafeZoneService } from './safezone.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CreateSafeZoneDto } from './dto/safezone.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/safezones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SafeZoneController {
  constructor(private readonly safeZoneService: SafeZoneService) {}

  @Post()
  @Roles(UserRole.PARENT, UserRole.ADMIN)
  async createSafeZone(@Body() dto: CreateSafeZoneDto) {
    return this.safeZoneService.createSafeZone(dto);
  }

  @Get('child/:childId')
  @Roles(UserRole.PARENT, UserRole.ADMIN, UserRole.CHILD, UserRole.NANNY)
  async getSafeZonesForChild(@Param('childId') childId: string) {
    return this.safeZoneService.getSafeZonesForChild(childId);
  }

  @Delete(':id')
  @Roles(UserRole.PARENT, UserRole.ADMIN)
  async deleteSafeZone(@Param('id') id: string) {
    return this.safeZoneService.deleteSafeZone(id);
  }
}
