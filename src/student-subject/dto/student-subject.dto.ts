import { IsInt, IsOptional, IsNumber } from 'class-validator';

export class CreateStudentSubjectDto {
  @IsInt()
  studentId: number;

  @IsInt()
  subjectId: number;


}

import { PartialType } from '@nestjs/mapped-types';

export class UpdateStudentSubjectDto extends PartialType(CreateStudentSubjectDto) {}
