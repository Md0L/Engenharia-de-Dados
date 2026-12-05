import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ProfessorService } from './professor.service';
import { ProfessorController } from './professor.controller';
import { Professor } from './entities/professor.entity';
import { ProfessorMongo, ProfessorSchema } from './schemas/professor.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Professor]),
    MongooseModule.forFeature([{ name: ProfessorMongo.name, schema: ProfessorSchema }]),
  ],
  controllers: [ProfessorController],
  providers: [ProfessorService],
  exports: [ProfessorService],
})
export class ProfessorModule {}
