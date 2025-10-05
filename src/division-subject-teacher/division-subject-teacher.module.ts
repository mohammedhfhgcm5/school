import { Module } from '@nestjs/common';
import { DivisionSubjectTeacherService } from './division-subject-teacher.service';
import { DivisionSubjectTeacherController } from './division-subject-teacher.controller';
import { PrismaService } from 'prisma/prisma.service';

@Module({
  controllers: [DivisionSubjectTeacherController],
  providers: [DivisionSubjectTeacherService,PrismaService],
})
export class DivisionSubjectTeacherModule {}
