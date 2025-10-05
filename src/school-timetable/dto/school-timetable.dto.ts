import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateSchoolTimetableDto {
  @IsString()
  day: string; // e.g., "Monday"

  @IsString()
  period: string; // e.g., "08:00"



  @IsInt()
  divisionSubjectTeacherId: number; // FK to Division_Subject_Teacher

  @IsOptional()
  @IsString()
  room?: string;
}

import { PartialType } from '@nestjs/mapped-types';

export class UpdateSchoolTimetableDto extends PartialType(CreateSchoolTimetableDto) {}
