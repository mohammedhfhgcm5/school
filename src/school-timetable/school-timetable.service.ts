import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSchoolTimetableDto,UpdateSchoolTimetableDto } from './dto/school-timetable.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class SchoolTimetableService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateSchoolTimetableDto) {
    return this.prisma.schoolTimetable.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.schoolTimetable.findMany({
      include: {
        divisionSubjectTeacher: true, // relation
      },
    });
  }

  async findOne(id: number) {
    const timetable = await this.prisma.schoolTimetable.findUnique({
      where: { id },
      include: { divisionSubjectTeacher: true },
    });
    if (!timetable) throw new NotFoundException('School Timetable not found');
    return timetable;
  }

  async update(id: number, data: UpdateSchoolTimetableDto) {
    await this.findOne(id);
    return this.prisma.schoolTimetable.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.schoolTimetable.delete({
      where: { id },
    });
  }
}
