import { IsNotEmpty, IsString, IsInt, Min, Max, IsOptional, IsDateString } from 'class-validator';

export class SubmitSdqDto {
  @IsNotEmpty()
  @IsString()
  patientId: string;

  @IsInt() @Min(0) @Max(10) emotionalScore: number;
  @IsInt() @Min(0) @Max(10) conductScore: number;
  @IsInt() @Min(0) @Max(10) hyperScore: number;
  @IsInt() @Min(0) @Max(10) peerScore: number;
  @IsInt() @Min(0) @Max(10) prosocialScore: number;

  @IsOptional()
  @IsString()
  clinicalNotes?: string;
}

export class CreateAppointmentDto {
  @IsNotEmpty()
  @IsString()
  parentId: string;

  @IsNotEmpty()
  @IsDateString()
  scheduledAt: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
