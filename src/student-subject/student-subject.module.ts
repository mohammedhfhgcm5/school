import { Module } from '@nestjs/common';
import { StudentSubjectService } from './student-subject.service';
import { StudentSubjectController } from './student-subject.controller';
import { PrismaService } from 'prisma/prisma.service';

@Module({
  controllers: [StudentSubjectController],
  providers: [StudentSubjectService, PrismaService],
})
export class StudentSubjectModule {}
