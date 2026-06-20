import { IsNotEmpty, IsString, IsEnum } from 'class-validator';
import { RewardStatus } from '@prisma/client';

export class RequestRewardDto {
  @IsNotEmpty({ message: 'Tên phần thưởng không được để trống' })
  @IsString()
  title: string;

  @IsNotEmpty({ message: 'Giá trị xu không được để trống' })
  costCoins: number;
}

export class DecideRewardDto {
  @IsNotEmpty()
  @IsEnum(RewardStatus)
  status: RewardStatus;
}
