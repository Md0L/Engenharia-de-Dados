import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { CursoService } from './curso.service';
import { CursoController } from './curso.controller';
import { Curso } from './entities/curso.entity';
import { CursoMongo, CursoSchema } from './schemas/curso.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Curso]),
    MongooseModule.forFeature([{ name: CursoMongo.name, schema: CursoSchema }]),
  ],
  controllers: [CursoController],
  providers: [CursoService],
  exports: [CursoService],
})
export class CursoModule {}
