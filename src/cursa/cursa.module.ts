import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { CursaService } from './cursa.service';
import { CursaController } from './cursa.controller';
import { Cursa } from './entities/cursa.entity';
import { CursaMongo, CursaSchema } from './schemas/cursa.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Cursa]),
    MongooseModule.forFeature([{ name: CursaMongo.name, schema: CursaSchema }]),
  ],
  controllers: [CursaController],
  providers: [CursaService],
  exports: [CursaService],
})
export class CursaModule {}
