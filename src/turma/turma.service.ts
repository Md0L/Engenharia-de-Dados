import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';
import { Turma } from './entities/turma.entity';
import { TurmaMongo, TurmaDocument } from './schemas/turma.schema';

@Injectable()
export class TurmaService {
  constructor(
    @InjectRepository(Turma)
    private readonly turmaRepository: Repository<Turma>,
    @InjectModel(TurmaMongo.name)
    private readonly turmaModel: Model<TurmaDocument>,
  ) {}

  // PostgreSQL
  async create(createTurmaDto: CreateTurmaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createTurmaDto);
    const turma = this.turmaRepository.create(createTurmaDto);
    return await this.turmaRepository.save(turma);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.turmaRepository.find({ relations: ['codDisc2', 'semestre2'] });
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const turma = await this.turmaRepository.findOne({
      where: { idTurma: id },
      relations: ['codDisc2', 'semestre2'],
    });
    if (!turma) {
      throw new NotFoundException(`Turma #${id} não encontrada no PostgreSQL`);
    }
    return turma;
  }

  async update(id: number, updateTurmaDto: UpdateTurmaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateTurmaDto);
    const turma = await this.findOne(id);
    Object.assign(turma, updateTurmaDto);
    return await this.turmaRepository.save(turma);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const turma = await this.findOne(id);
    return await this.turmaRepository.remove(turma);
  }

  // MongoDB
  async createMongo(createTurmaDto: CreateTurmaDto): Promise<TurmaDocument> {
    let idTurma = (createTurmaDto as any).idTurma;
    if (!idTurma) {
      const last = await this.turmaModel.findOne().sort({ idTurma: -1 }).exec();
      idTurma = (last && last.idTurma ? last.idTurma : 0) + 1;
    }
    const created = new this.turmaModel({ ...createTurmaDto, idTurma });
    return await created.save();
  }

  async findAllMongo(): Promise<TurmaDocument[]> {
    return await this.turmaModel.find().exec();
  }

  async findOneMongo(idTurma: number): Promise<TurmaDocument> {
    const turma = await this.turmaModel.findOne({ idTurma }).exec();
    if (!turma) {
      throw new NotFoundException(`Turma #${idTurma} não encontrada no MongoDB`);
    }
    return turma;
  }

  async updateMongo(idTurma: number, updateTurmaDto: UpdateTurmaDto): Promise<TurmaDocument> {
    const updated = await this.turmaModel.findOneAndUpdate({ idTurma }, updateTurmaDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Turma #${idTurma} não encontrada no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idTurma: number): Promise<any> {
    const removed = await this.turmaModel.findOneAndDelete({ idTurma }).exec();
    if (!removed) {
      throw new NotFoundException(`Turma #${idTurma} não encontrada no MongoDB`);
    }
    return removed;
  }
}
