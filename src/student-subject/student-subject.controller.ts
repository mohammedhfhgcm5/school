import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { StudentSubjectService } from './student-subject.service';
import { CreateStudentSubjectDto,UpdateStudentSubjectDto } from './dto/student-subject.dto';

@Controller('student-subjects')
export class StudentSubjectController {
  constructor(private readonly studentSubjectService: StudentSubjectService) {}

  @Post()
  create(@Body() createDto: CreateStudentSubjectDto) {
    return this.studentSubjectService.create(createDto);
  }

  @Get()
  findAll() {
    return this.studentSubjectService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentSubjectService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateStudentSubjectDto,
  ) {
    return this.studentSubjectService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentSubjectService.remove(id);
  }
}
