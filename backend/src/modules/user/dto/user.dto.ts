import { IsString, IsOptional, IsEnum, IsNotEmpty } from 'class-validator';
import { RelationshipType } from '@prisma/client';

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  avatar?: string;
}

export class LinkAccountDto {
  @IsNotEmpty({ message: 'ID đích không được để trống' })
  @IsString()
  receiverId: string;

  @IsNotEmpty({ message: 'Loại liên kết không hợp lệ' })
  @IsEnum(RelationshipType)
  relationshipType: RelationshipType;
}
