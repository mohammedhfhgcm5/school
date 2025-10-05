import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DivisionModule } from './division/division.module';
import { StudentModule } from './student/student.module';
import { TeacherModule } from './teacher/teacher.module';
import { SubjectModule } from './subject/subject.module';
import { SchoolTimetableModule } from './school-timetable/school-timetable.module';
import { StudentSubjectModule } from './student-subject/student-subject.module';
import { DivisionSubjectTeacherModule } from './division-subject-teacher/division-subject-teacher.module';

@Module({
  imports: [DivisionModule, StudentModule, TeacherModule, SubjectModule, SchoolTimetableModule, StudentSubjectModule, DivisionSubjectTeacherModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
