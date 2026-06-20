import { IsNotEmpty, IsString, IsDateString, IsNumber, Min, Max, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'Lớp học không được để trống' })
  @IsString()
  classGrade: string;

  @IsNotEmpty({ message: 'Tiêu đề không được để trống' })
  @IsString()
  title: string;

  @IsNotEmpty({ message: 'Mô tả bài tập không được để trống' })
  @IsString()
  description: string;

  @IsNotEmpty({ message: 'Hạn nộp không được để trống' })
  @IsDateString()
  deadline: string;
}

export class GradeSubmissionDto {
  @IsNotEmpty({ message: 'Điểm số không được để trống' })
  @IsNumber()
  @Min(0) @Max(10)
  grade: number;

  @IsOptional()
  @IsString()
  feedback?: string;
}
