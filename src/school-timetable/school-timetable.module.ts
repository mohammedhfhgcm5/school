import { Module } from '@nestjs/common';
import { SchoolTimetableService } from './school-timetable.service';
import { SchoolTimetableController } from './school-timetable.controller';
import { PrismaService } from 'prisma/prisma.service';

@Module({
  controllers: [SchoolTimetableController],
  providers: [SchoolTimetableService ,PrismaService],
})
export class SchoolTimetableModule {}
