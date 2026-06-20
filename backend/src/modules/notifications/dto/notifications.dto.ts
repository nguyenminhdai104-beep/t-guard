import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';
import { SeverityLevel } from '@prisma/client';

export class CreateNotificationDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsNotEmpty()
  @IsString()
  type: string; // "screentime" | "location" | "sos" | "reward" | "system"

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsOptional()
  @IsEnum(SeverityLevel)
  severity?: SeverityLevel;
}
