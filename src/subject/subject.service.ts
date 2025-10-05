import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSubjectDto,UpdateSubjectDto } from './dto/subject.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class SubjectService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateSubjectDto) {
    return this.prisma.subject.create({ data });
  }

  async findAll() {
    return this.prisma.subject.findMany({
      include: {
        studentSubjects: true,
        divisionSubjectTeachers: true,
      },
    });
  }

  async findOne(id: number) {
    const subject = await this.prisma.subject.findUnique({
      where: { id },
      include: {
        studentSubjects: true,
        divisionSubjectTeachers: true,
      },
    });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  async update(id: number, data: UpdateSubjectDto) {
    await this.findOne(id);
    return this.prisma.subject.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.subject.delete({
      where: { id },
    });
  }
}
