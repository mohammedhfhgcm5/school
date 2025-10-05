import { IsString, IsOptional } from 'class-validator';

export class CreateSubjectDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;
}

import { PartialType } from '@nestjs/mapped-types';

export class UpdateSubjectDto extends PartialType(CreateSubjectDto) {}
