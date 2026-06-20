import { IsNotEmpty, IsString, IsArray, IsNumber } from 'class-validator';

export class QuizAnswerDto {
  @IsNotEmpty()
  @IsString()
  wordId: string;

  @IsNotEmpty()
  @IsString()
  selectedOption: string;
}

export class SubmitQuizDto {
  @IsNotEmpty()
  @IsString()
  topicId: string;

  @IsNotEmpty()
  @IsArray()
  answers: QuizAnswerDto[];

  @IsNotEmpty()
  @IsNumber()
  score: number; // 0-100
}
