import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCursaDto } from './dto/create-cursa.dto';
import { UpdateCursaDto } from './dto/update-cursa.dto';
import { Cursa } from './entities/cursa.entity';
import { CursaMongo, CursaDocument } from './schemas/cursa.schema';

@Injectable()
export class CursaService {
  constructor(
    @InjectRepository(Cursa)
    private readonly cursaRepository: Repository<Cursa>,
    @InjectModel(CursaMongo.name)
    private readonly cursaModel: Model<CursaDocument>,
  ) {}

  // PostgreSQL
  async create(createCursaDto: CreateCursaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createCursaDto);
    const cursa = this.cursaRepository.create(createCursaDto);
    return await this.cursaRepository.save(cursa);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.cursaRepository.find({ relations: ['idTurma2', 'matEstudante2'] });
  }

  async findOne(matEstudante: string, idTurma: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(matEstudante, idTurma);
    const cursa = await this.cursaRepository.findOne({
      where: { matEstudante, idTurma },
      relations: ['idTurma2', 'matEstudante2'],
    });
    if (!cursa) {
      throw new NotFoundException(`Registro Cursa para Estudante ${matEstudante} e Turma ${idTurma} não encontrado no PostgreSQL`);
    }
    return cursa;
  }

  async update(matEstudante: string, idTurma: number, updateCursaDto: UpdateCursaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(matEstudante, idTurma, updateCursaDto);
    const cursa = await this.findOne(matEstudante, idTurma);
    Object.assign(cursa, updateCursaDto);
    return await this.cursaRepository.save(cursa);
  }

  async remove(matEstudante: string, idTurma: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(matEstudante, idTurma);
    const cursa = await this.findOne(matEstudante, idTurma);
    return await this.cursaRepository.remove(cursa);
  }

  // MongoDB
  async createMongo(createCursaDto: CreateCursaDto): Promise<CursaDocument> {
    const created = new this.cursaModel(createCursaDto);
    return await created.save();
  }

  async findAllMongo(): Promise<CursaDocument[]> {
    return await this.cursaModel.find().exec();
  }

  async findOneMongo(matEstudante: string, idTurma: number): Promise<CursaDocument> {
    const cursa = await this.cursaModel.findOne({ matEstudante, idTurma }).exec();
    if (!cursa) {
      throw new NotFoundException(`Registro Cursa para Estudante ${matEstudante} e Turma ${idTurma} não encontrado no MongoDB`);
    }
    return cursa;
  }

  async updateMongo(matEstudante: string, idTurma: number, updateCursaDto: UpdateCursaDto): Promise<CursaDocument> {
    const updated = await this.cursaModel.findOneAndUpdate({ matEstudante, idTurma }, updateCursaDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Registro Cursa para Estudante ${matEstudante} e Turma ${idTurma} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(matEstudante: string, idTurma: number): Promise<any> {
    const removed = await this.cursaModel.findOneAndDelete({ matEstudante, idTurma }).exec();
    if (!removed) {
      throw new NotFoundException(`Registro Cursa para Estudante ${matEstudante} e Turma ${idTurma} não encontrado no MongoDB`);
    }
    return removed;
  }
}
