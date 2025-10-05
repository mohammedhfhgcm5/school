import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { DivisionSubjectTeacherService } from './division-subject-teacher.service';
import { CreateDivisionSubjectTeacherDto, UpdateDivisionSubjectTeacherDto} from './dto/division-subject-teacher.dto';

@Controller('division-subject-teachers')
export class DivisionSubjectTeacherController {
  constructor(private readonly service: DivisionSubjectTeacherService) {}

  @Post()
  create(@Body() createDto: CreateDivisionSubjectTeacherDto) {
    return this.service.create(createDto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDivisionSubjectTeacherDto,
  ) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
