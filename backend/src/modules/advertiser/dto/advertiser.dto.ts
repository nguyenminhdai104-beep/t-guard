import { IsNotEmpty, IsString, IsNumber, IsArray, Min } from 'class-validator';

export class CreateCampaignDto {
  @IsNotEmpty({ message: 'Tên chiến dịch không được để trống' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'Ngân sách không được để trống' })
  @IsNumber()
  @Min(100000, { message: 'Ngân sách tối thiểu là 100,000 VND' })
  budget: number;

  @IsNotEmpty({ message: 'Ngân sách ngày không được để trống' })
  @IsNumber()
  @Min(10000, { message: 'Ngân sách ngày tối thiểu là 10,000 VND' })
  dailyBudget: number;

  @IsNotEmpty()
  @IsNumber()
  targetAgeStart: number;

  @IsNotEmpty()
  @IsNumber()
  targetAgeEnd: number;

  @IsNotEmpty()
  @IsArray()
  keywords: string[];
}

export class DepositDto {
  @IsNotEmpty({ message: 'Số tiền nạp không được để trống' })
  @IsNumber()
  @Min(50000, { message: 'Số tiền nạp tối thiểu là 50,000 VND' })
  amount: number;

  @IsNotEmpty()
  @IsString()
  method: string; // "stripe" | "bank"
}
