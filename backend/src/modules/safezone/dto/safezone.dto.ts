import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsOptional, Min } from 'class-validator';

export class CreateSafeZoneDto {
  @IsNotEmpty()
  @IsString()
  childId: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  latitude: number;

  @IsNotEmpty()
  @IsNumber()
  longitude: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(10, { message: 'Bán kính tối thiểu là 10 mét' })
  radiusMeters: number;

  @IsOptional()
  @IsBoolean()
  alertOnEnter?: boolean;

  @IsOptional()
  @IsBoolean()
  alertOnExit?: boolean;
}
