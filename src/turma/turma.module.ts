import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { TurmaService } from './turma.service';
import { TurmaController } from './turma.controller';
import { Turma } from './entities/turma.entity';
import { TurmaMongo, TurmaSchema } from './schemas/turma.schema';

@Module({
  imports: [
    TypeOrmModule.forFeature([Turma]),
    MongooseModule.forFeature([{ name: TurmaMongo.name, schema: TurmaSchema }]),
  ],
  controllers: [TurmaController],
  providers: [TurmaService],
  exports: [TurmaService],
})
export class TurmaModule {}
