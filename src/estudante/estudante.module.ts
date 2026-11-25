import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { EstudanteService } from './estudante.service';
import { EstudanteController } from './estudante.controller';
import { Estudante } from './entities/estudante.entity';
import { EstudanteMongo, EstudanteSchema } from './schemas/estudante.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Estudante]),
    MongooseModule.forFeature([{ name: EstudanteMongo.name, schema: EstudanteSchema }]),
  ],
  controllers: [EstudanteController],
  providers: [EstudanteService],
  exports: [EstudanteService],
})
export class EstudanteModule {}
