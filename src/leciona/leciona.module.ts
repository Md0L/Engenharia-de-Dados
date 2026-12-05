import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { LecionaService } from './leciona.service';
import { LecionaController } from './leciona.controller';
import { Leciona } from './entities/leciona.entity';
import { LecionaMongo, LecionaSchema } from './schemas/leciona.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Leciona]),
    MongooseModule.forFeature([{ name: LecionaMongo.name, schema: LecionaSchema }]),
  ],
  controllers: [LecionaController],
  providers: [LecionaService],
  exports: [LecionaService],
})
export class LecionaModule {}
