import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { HorarioService } from './horario.service';
import { HorarioController } from './horario.controller';
import { Horario } from './entities/horario.entity';
import { HorarioMongo, HorarioSchema } from './schemas/horario.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Horario]),
    MongooseModule.forFeature([{ name: HorarioMongo.name, schema: HorarioSchema }]),
  ],
  controllers: [HorarioController],
  providers: [HorarioService],
  exports: [HorarioService],
})
export class HorarioModule { }
