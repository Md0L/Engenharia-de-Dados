import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { DepartamentoService } from './departamento.service';
import { DepartamentoController } from './departamento.controller';
import { Departamento } from './entities/departamento.entity';
import { DepartamentoMongo, DepartamentoSchema } from './schemas/departamento.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Departamento]),
    MongooseModule.forFeature([{ name: DepartamentoMongo.name, schema: DepartamentoSchema }]),
  ],
  controllers: [DepartamentoController],
  providers: [DepartamentoService],
  exports: [DepartamentoService],
})
export class DepartamentoModule {}
