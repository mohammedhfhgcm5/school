import { IsInt, IsString } from 'class-validator';
export class CreateStudentDto {
  @IsString()
  name: string;

  @IsInt()
  divisionId: number;
}

import { PartialType } from '@nestjs/mapped-types';
export class UpdateStudentDto extends PartialType(CreateStudentDto) {}