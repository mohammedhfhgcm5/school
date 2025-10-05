import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateDivisionSubjectTeacherDto {
  @IsInt()
  divisionId: number;

  @IsInt()
  subjectId: number;

  @IsInt()
  teacherId: number;

  @IsOptional()
  @IsString()
  academicYear?: string; // e.g., "2024-2025"
}

import { PartialType } from '@nestjs/mapped-types';

export class UpdateDivisionSubjectTeacherDto extends PartialType(CreateDivisionSubjectTeacherDto) {}
