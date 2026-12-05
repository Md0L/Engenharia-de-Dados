import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { PlanoService } from './plano.service';
import { PlanoController } from './plano.controller';
import { Plano } from './entities/plano.entity';
import { PlanoMongo, PlanoSchema } from './schemas/plano.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Plano]),
    MongooseModule.forFeature([{ name: PlanoMongo.name, schema: PlanoSchema }]),
  ],
  controllers: [PlanoController],
  providers: [PlanoService],
  exports: [PlanoService],
})
export class PlanoModule {}
