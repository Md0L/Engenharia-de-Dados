import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateLecionaDto } from './dto/create-leciona.dto';
import { UpdateLecionaDto } from './dto/update-leciona.dto';
import { Leciona } from './entities/leciona.entity';
import { LecionaMongo, LecionaDocument } from './schemas/leciona.schema';

@Injectable()
export class LecionaService {
  constructor(
    @InjectRepository(Leciona)
    private readonly lecionaRepository: Repository<Leciona>,
    @InjectModel(LecionaMongo.name)
    private readonly lecionaModel: Model<LecionaDocument>,
  ) {}

  // PostgreSQL
  async create(createLecionaDto: CreateLecionaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createLecionaDto);
    const leciona = this.lecionaRepository.create(createLecionaDto);
    return await this.lecionaRepository.save(leciona);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.lecionaRepository.find({ relations: ['idTurma2', 'professor'] });
  }

  async findOne(idTurma: number, matProfessor: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(idTurma, matProfessor);
    const leciona = await this.lecionaRepository.findOne({
      where: { idTurma, matProfessor },
      relations: ['idTurma2', 'professor'],
    });
    if (!leciona) {
      throw new NotFoundException(`Registro Leciona para Turma ${idTurma} e Professor ${matProfessor} não encontrado no PostgreSQL`);
    }
    return leciona;
  }

  async update(idTurma: number, matProfessor: string, updateLecionaDto: UpdateLecionaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(idTurma, matProfessor, updateLecionaDto);
    const leciona = await this.findOne(idTurma, matProfessor);
    Object.assign(leciona, updateLecionaDto);
    return await this.lecionaRepository.save(leciona);
  }

  async remove(idTurma: number, matProfessor: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(idTurma, matProfessor);
    const leciona = await this.findOne(idTurma, matProfessor);
    return await this.lecionaRepository.remove(leciona);
  }

  // MongoDB
  async createMongo(createLecionaDto: CreateLecionaDto): Promise<LecionaDocument> {
    const created = new this.lecionaModel(createLecionaDto);
    return await created.save();
  }

  async findAllMongo(): Promise<LecionaDocument[]> {
    return await this.lecionaModel.find().exec();
  }

  async findOneMongo(idTurma: number, matProfessor: string): Promise<LecionaDocument> {
    const leciona = await this.lecionaModel.findOne({ idTurma, matProfessor }).exec();
    if (!leciona) {
      throw new NotFoundException(`Registro Leciona para Turma ${idTurma} e Professor ${matProfessor} não encontrado no MongoDB`);
    }
    return leciona;
  }

  async updateMongo(idTurma: number, matProfessor: string, updateLecionaDto: UpdateLecionaDto): Promise<LecionaDocument> {
    const updated = await this.lecionaModel.findOneAndUpdate({ idTurma, matProfessor }, updateLecionaDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Registro Leciona para Turma ${idTurma} e Professor ${matProfessor} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idTurma: number, matProfessor: string): Promise<any> {
    const removed = await this.lecionaModel.findOneAndDelete({ idTurma, matProfessor }).exec();
    if (!removed) {
      throw new NotFoundException(`Registro Leciona para Turma ${idTurma} e Professor ${matProfessor} não encontrado no MongoDB`);
    }
    return removed;
  }
}
