import { Controller, Post, Put, Get, Param, Body, UseGuards, Query } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateTaskDto, GradeSubmissionDto } from './dto/teacher.dto';
import { UserRole } from '@prisma/client';

@Controller('v1/teacher')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.TEACHER, UserRole.ADMIN)
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Get('students')
  async getStudents(@Query('classGrade') classGrade: string) {
    return this.teacherService.getMyStudents(classGrade || 'Class 3A');
  }

  @Post('homework')
  async createHomework(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateTaskDto,
  ) {
    return this.teacherService.createHomework(user.id, dto);
  }

  @Get('homework/:taskId/submissions')
  async getSubmissions(@Param('taskId') taskId: string) {
    return this.teacherService.getSubmissions(taskId);
  }

  @Put('submissions/:id/grade')
  async gradeSubmission(
    @Param('id') submissionId: string,
    @CurrentUser() user: { id: string },
    @Body() dto: GradeSubmissionDto,
  ) {
    return this.teacherService.gradeSubmission(submissionId, user.id, dto);
  }
}
