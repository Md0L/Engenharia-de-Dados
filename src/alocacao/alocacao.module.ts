import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { AlocacaoService } from './alocacao.service';
import { AlocacaoController } from './alocacao.controller';
import { Alocacao } from './entities/alocacao.entity';
import { AlocacaoMongo, AlocacaoSchema } from './schemas/alocacao.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Alocacao]),
    MongooseModule.forFeature([{ name: AlocacaoMongo.name, schema: AlocacaoSchema }]),
  ],
  controllers: [AlocacaoController],
  providers: [AlocacaoService],
  exports: [AlocacaoService],
})
export class AlocacaoModule {}
