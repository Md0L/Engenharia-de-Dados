import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { DisciplinaService } from './disciplina.service';
import { DisciplinaController } from './disciplina.controller';
import { Disciplina } from './entities/disciplina.entity';
import { DisciplinaMongo, DisciplinaSchema } from './schemas/disciplina.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Disciplina]),
    MongooseModule.forFeature([{ name: DisciplinaMongo.name, schema: DisciplinaSchema }]),
  ],
  controllers: [DisciplinaController],
  providers: [DisciplinaService],
  exports: [DisciplinaService],
})
export class DisciplinaModule {}
