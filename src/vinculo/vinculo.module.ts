import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { VinculoService } from './vinculo.service';
import { VinculoController } from './vinculo.controller';
import { Vinculo } from './entities/vinculo.entity';
import { VinculoMongo, VinculoSchema } from './schemas/vinculo.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vinculo]),
    MongooseModule.forFeature([{ name: VinculoMongo.name, schema: VinculoSchema }]),
  ],
  controllers: [VinculoController],
  providers: [VinculoService],
  exports: [VinculoService],
})
export class VinculoModule {}
