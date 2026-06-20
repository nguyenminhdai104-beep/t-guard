import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitSdqDto, CreateAppointmentDto } from './dto/psychologist.dto';

@Injectable()
export class PsychologistService {
  constructor(private readonly prisma: PrismaService) {}

  async getPatients(psychologistId: string) {
    return this.prisma.psychiatricPatient.findMany({
      where: { psychologistId },
      include: {
        child: { select: { id: true, name: true, avatar: true } },
      },
    });
  }

  async getPatientProfile(patientId: string) {
    const patient = await this.prisma.psychiatricPatient.findUnique({
      where: { childId: patientId },
      include: {
        child: { select: { id: true, name: true, phone: true } },
        assessments: { orderBy: { createdAt: 'desc' } },
        reports: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!patient) {
      throw new NotFoundException('Không tìm thấy thông tin bệnh nhân này');
    }
    return patient;
  }

  async submitSdq(dto: SubmitSdqDto) {
    const patient = await this.prisma.psychiatricPatient.findUnique({
      where: { childId: dto.patientId },
    });
    if (!patient) {
      throw new NotFoundException('Không tìm thấy thông tin bệnh nhân này');
    }

    // Determine risk level based on SDQ scores sum (emotional + conduct + hyper + peer)
    // 0-15: LOW, 16-25: MEDIUM, 26-40: HIGH
    const totalScore = dto.emotionalScore + dto.conductScore + dto.hyperScore + dto.peerScore;
    const riskLevel = totalScore >= 26 ? 'HIGH' : totalScore >= 16 ? 'MEDIUM' : 'LOW';

    // Update severity in patient details
    await this.prisma.psychiatricPatient.update({
      where: { childId: dto.patientId },
      data: { severity: riskLevel },
    });

    return this.prisma.clinicalAssessment.create({
      data: {
        patientId: patient.id,
        emotionalScore: dto.emotionalScore,
        conductScore: dto.conductScore,
        hyperScore: dto.hyperScore,
        peerScore: dto.peerScore,
        prosocialScore: dto.prosocialScore,
        riskLevel,
        clinicalNotes: dto.clinicalNotes,
      },
    });
  }

  async createAppointment(psychologistId: string, dto: CreateAppointmentDto) {
    return this.prisma.appointment.create({
      data: {
        psychologistId,
        parentId: dto.parentId,
        scheduledAt: new Date(dto.scheduledAt),
        notes: dto.notes,
      },
    });
  }

  async getMyAppointments(psychologistId: string) {
    return this.prisma.appointment.findMany({
      where: { psychologistId },
      include: {
        parent: { select: { id: true, name: true, phone: true } },
      },
      orderBy: { scheduledAt: 'asc' },
    });
  }
}
