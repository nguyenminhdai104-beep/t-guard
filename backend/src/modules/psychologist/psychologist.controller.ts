import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';
import { PsychologistService } from './psychologist.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { SubmitSdqDto, CreateAppointmentDto } from './dto/psychologist.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/psychologist')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.PSYCHOLOGIST, UserRole.ADMIN)
export class PsychologistController {
  constructor(private readonly psychologistService: PsychologistService) {}

  @Get('patients')
  async getPatients(@CurrentUser() user: { id: string }) {
    return this.psychologistService.getPatients(user.id);
  }

  @Get('patients/:id')
  async getPatientProfile(@Param('id') id: string) {
    return this.psychologistService.getPatientProfile(id);
  }

  @Post('assessments')
  async submitSdq(@Body() dto: SubmitSdqDto) {
    return this.psychologistService.submitSdq(dto);
  }

  @Post('appointments')
  async createAppointment(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateAppointmentDto,
  ) {
    return this.psychologistService.createAppointment(user.id, dto);
  }

  @Get('appointments')
  async getMyAppointments(@CurrentUser() user: { id: string }) {
    return this.psychologistService.getMyAppointments(user.id);
  }
}
