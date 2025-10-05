import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { SchoolTimetableService } from './school-timetable.service';
import { CreateSchoolTimetableDto,UpdateSchoolTimetableDto } from './dto/school-timetable.dto';

@Controller('school-timetables')
export class SchoolTimetableController {
  constructor(private readonly schoolTimetableService: SchoolTimetableService) {}

  @Post()
  create(@Body() createDto: CreateSchoolTimetableDto) {
    return this.schoolTimetableService.create(createDto);
  }

  @Get()
  findAll() {
    return this.schoolTimetableService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.schoolTimetableService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSchoolTimetableDto,
  ) {
    return this.schoolTimetableService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.schoolTimetableService.remove(id);
  }
}
