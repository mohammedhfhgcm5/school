import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDivisionSubjectTeacherDto, UpdateDivisionSubjectTeacherDto} from './dto/division-subject-teacher.dto';
import { PrismaService } from 'prisma/prisma.service';


@Injectable()
export class DivisionSubjectTeacherService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateDivisionSubjectTeacherDto) {
    return this.prisma.divisionSubjectTeacher.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.divisionSubjectTeacher.findMany({
      include: {
        division: true,
        subject: true,
        teacher: true,
        schoolTimetables: true,
      },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.divisionSubjectTeacher.findUnique({
      where: { id },
      include: {
        division: true,
        subject: true,
        teacher: true,
        schoolTimetables: true,
      },
    });

    if (!record) throw new NotFoundException('Division-Subject-Teacher not found');
    return record;
  }

  async update(id: number, data: UpdateDivisionSubjectTeacherDto) {
    await this.findOne(id);
    return this.prisma.divisionSubjectTeacher.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.divisionSubjectTeacher.delete({
      where: { id },
    });
  }
}
