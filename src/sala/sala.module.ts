import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { SalaService } from './sala.service';
import { SalaController } from './sala.controller';
import { Sala } from './entities/sala.entity';
import { SalaMongo, SalaSchema } from './schemas/sala.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Sala]),
    MongooseModule.forFeature([{ name: SalaMongo.name, schema: SalaSchema }]),
  ],
  controllers: [SalaController],
  providers: [SalaService],
  exports: [SalaService],
})
export class SalaModule {}
