import { IsString, IsOptional } from 'class-validator';

export class CreateTeacherDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

import { PartialType } from '@nestjs/mapped-types';

export class UpdateTeacherDto extends PartialType(CreateTeacherDto) {}
