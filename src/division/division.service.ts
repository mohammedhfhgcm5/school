import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateDivisionDto, UpdateDivisionDto } from './dto/division.dto';

@Injectable()
export class DivisionService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateDivisionDto) {
    return this.prisma.division.create({ data });
  }

  findAll() {
    return this.prisma.division.findMany({
      include: { students: true, divisionSubjectTeachers: true },
    });
  }

  findOne(id: number) {
    return this.prisma.division.findUnique({
      where: { id },
      include: { students: true, divisionSubjectTeachers: true },
    });
  }

  update(id: number, data: UpdateDivisionDto) {
    return this.prisma.division.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.division.delete({ where: { id } });
  }
}
