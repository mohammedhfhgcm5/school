import { Module } from '@nestjs/common';
import { DivisionSubjectTeacherService } from './division-subject-teacher.service';
import { DivisionSubjectTeacherController } from './division-subject-teacher.controller';

@Module({
  controllers: [DivisionSubjectTeacherController],
  providers: [DivisionSubjectTeacherService],
})
export class DivisionSubjectTeacherModule {}
