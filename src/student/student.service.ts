import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';


@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateStudentDto) {
    return this.prisma.student.create({ data });
  }

  findAll() {
    return this.prisma.student.findMany({ include: { division: true, studentSubjects: true } });
  }

  findOne(id: number) {
    return this.prisma.student.findUnique({ where: { id }, include: { division: true, studentSubjects: true } });
  }

  update(id: number, data: UpdateStudentDto) {
    return this.prisma.student.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.prisma.student.delete({ where: { id } });
  }
}
