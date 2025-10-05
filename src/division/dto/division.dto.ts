import { IsString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';


export class CreateDivisionDto {
  @IsString()
  name: string;
}



export class UpdateDivisionDto extends PartialType(CreateDivisionDto) {}