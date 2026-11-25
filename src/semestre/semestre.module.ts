import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { SemestreService } from './semestre.service';
import { SemestreController } from './semestre.controller';
import { Semestre } from './entities/semestre.entity';
import { SemestreMongo, SemestreSchema } from './schemas/semestre.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Semestre]),
    MongooseModule.forFeature([{ name: SemestreMongo.name, schema: SemestreSchema }]),
  ],
  controllers: [SemestreController],
  providers: [SemestreService],
  exports: [SemestreService],
})
export class SemestreModule {}
