import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeacherDto ,UpdateTeacherDto} from './dto/teacher.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class TeacherService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateTeacherDto) {
    return this.prisma.teacher.create({ data });
  }

  async findAll() {
    return this.prisma.teacher.findMany({
      include: {
        divisionSubjectTeachers: true, // optional relation include
      },
    });
  }

  async findOne(id: number) {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      include: { divisionSubjectTeachers: true },
    });
    if (!teacher) throw new NotFoundException('Teacher not found');
    return teacher;
  }

  async update(id: number, data: UpdateTeacherDto) {
    await this.findOne(id); // check existence
    return this.prisma.teacher.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.teacher.delete({
      where: { id },
    });
  }
}
