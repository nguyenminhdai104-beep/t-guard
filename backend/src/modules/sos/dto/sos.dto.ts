import { IsNotEmpty, IsNumber, IsBoolean, IsOptional, IsString } from 'class-validator';

export class TriggerSosDto {
  @IsNotEmpty()
  @IsNumber()
  latitude: number;

  @IsNotEmpty()
  @IsNumber()
  longitude: number;
}

export class ResolveSosDto {
  @IsNotEmpty()
  @IsBoolean()
  isResolved: boolean;

  @IsOptional()
  @IsString()
  resolvedBy?: string;
}
