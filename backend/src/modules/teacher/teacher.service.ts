import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto, GradeSubmissionDto } from './dto/teacher.dto';

@Injectable()
export class TeacherService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyStudents(classGrade: string) {
    return this.prisma.studentRecord.findMany({
      where: { classGrade },
      include: {
        child: { select: { id: true, name: true, email: true, avatar: true } },
      },
    });
  }

  async createHomework(teacherId: string, dto: CreateTaskDto) {
    return this.prisma.homeworkTask.create({
      data: {
        teacherId,
        classGrade: dto.classGrade,
        title: dto.title,
        description: dto.description,
        deadline: new Date(dto.deadline),
      },
    });
  }

  async gradeSubmission(submissionId: string, graderId: string, dto: GradeSubmissionDto) {
    const sub = await this.prisma.homeworkSubmission.findUnique({
      where: { id: submissionId },
    });

    if (!sub) {
      throw new NotFoundException('Không tìm thấy bài nộp này');
    }

    return this.prisma.homeworkSubmission.update({
      where: { id: submissionId },
      data: {
        status: 'graded',
        grade: dto.grade,
        feedback: dto.feedback,
        gradedById: graderId,
      },
    });
  }

  async getSubmissions(taskId: string) {
    return this.prisma.homeworkSubmission.findMany({
      where: { taskId },
      include: {
        student: {
          include: {
            child: { select: { id: true, name: true } },
          },
        },
      },
    });
  }
}
