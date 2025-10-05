import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentSubjectDto,UpdateStudentSubjectDto } from './dto/student-subject.dto';

import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class StudentSubjectService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateStudentSubjectDto) {
    return this.prisma.studentSubject.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.studentSubject.findMany({
      include: {
        student: true,
        subject: true,
      },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.studentSubject.findUnique({
      where: { id },
      include: {
        student: true,
        subject: true,
      },
    });
    if (!record) throw new NotFoundException('Student-Subject record not found');
    return record;
  }

  async update(id: number, data: UpdateStudentSubjectDto) {
    await this.findOne(id);
    return this.prisma.studentSubject.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.studentSubject.delete({
      where: { id },
    });
  }
}
