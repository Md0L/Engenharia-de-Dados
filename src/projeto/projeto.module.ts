import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ProjetoService } from './projeto.service';
import { ProjetoController } from './projeto.controller';
import { Projeto } from './entities/projeto.entity';
import { ProjetoMongo, ProjetoSchema } from './schemas/projeto.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Projeto]),
    MongooseModule.forFeature([{ name: ProjetoMongo.name, schema: ProjetoSchema }]),
  ],
  controllers: [ProjetoController],
  providers: [ProjetoService],
  exports: [ProjetoService],
})
export class ProjetoModule {}
