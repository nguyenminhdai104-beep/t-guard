import { Controller, Get, Post, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ParentService } from './parent.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '@prisma/client';

@Controller('v1/parent')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.PARENT, UserRole.ADMIN)
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Get('children')
  async getLinkedChildren(@CurrentUser() user: { id: string }) {
    return this.parentService.getLinkedChildren(user.id);
  }

  @Get('screentime/:childId')
  async getScreentimeLogs(@Param('childId') childId: string) {
    return this.parentService.getScreentimeLogs(childId);
  }

  @Post('devices/:id/lock')
  async lockChildDevice(
    @Param('id') deviceId: string,
    @Body('isLocked') isLocked: boolean,
  ) {
    return this.parentService.lockChildDevice(deviceId, isLocked);
  }
}
