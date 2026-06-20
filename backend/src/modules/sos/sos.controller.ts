import { Controller, Post, Put, Get, Param, Body, UseGuards } from '@nestjs/common';
import { SosService } from './sos.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TriggerSosDto, ResolveSosDto } from './dto/sos.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/sos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SosController {
  constructor(private readonly sosService: SosService) {}

  @Post('trigger')
  @Roles(UserRole.CHILD)
  async triggerSos(
    @CurrentUser() user: { id: string },
    @Body() dto: TriggerSosDto,
  ) {
    return this.sosService.triggerSos(user.id, dto);
  }

  @Put(':id/resolve')
  @Roles(UserRole.PARENT, UserRole.ADMIN)
  async resolveSos(
    @Param('id') id: string,
    @Body() dto: ResolveSosDto,
  ) {
    return this.sosService.resolveSos(id, dto);
  }

  @Get('active')
  @Roles(UserRole.PARENT, UserRole.ADMIN, UserRole.NANNY)
  async getActiveSos() {
    return this.sosService.getActiveSos();
  }
}
