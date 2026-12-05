import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePlanoDto } from './dto/create-plano.dto';
import { UpdatePlanoDto } from './dto/update-plano.dto';
import { Plano } from './entities/plano.entity';
import { PlanoMongo, PlanoDocument } from './schemas/plano.schema';

@Injectable()
export class PlanoService {
  constructor(
    @InjectRepository(Plano)
    private readonly planoRepository: Repository<Plano>,
    @InjectModel(PlanoMongo.name)
    private readonly planoModel: Model<PlanoDocument>,
  ) {}

  // PostgreSQL
  async create(createPlanoDto: CreatePlanoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createPlanoDto);
    const { idProjeto, matProfessor, ...rest } = createPlanoDto;
    const plano = this.planoRepository.create({
      ...rest,
      ...(idProjeto ? { idProjeto: { idProjeto } as any } : {}),
      ...(matProfessor ? { professor: { matProfessor } as any } : {}),
    });
    return await this.planoRepository.save(plano);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.planoRepository.find({
      relations: ['idProjeto', 'matEstudante2', 'professor'],
    });
  }

  async findOne(matEstudante: string, ano: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(matEstudante, ano);
    const plano = await this.planoRepository.findOne({
      where: { matEstudante, ano },
      relations: ['idProjeto', 'matEstudante2', 'professor'],
    });
    if (!plano) {
      throw new NotFoundException(`Plano para Estudante ${matEstudante} e Ano ${ano} não encontrado no PostgreSQL`);
    }
    return plano;
  }

  async update(matEstudante: string, ano: number, updatePlanoDto: UpdatePlanoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(matEstudante, ano, updatePlanoDto);
    const plano = await this.findOne(matEstudante, ano);
    const { idProjeto, matProfessor, ...rest } = updatePlanoDto;
    Object.assign(plano, rest);
    if (idProjeto !== undefined) {
      plano.idProjeto = idProjeto ? ({ idProjeto } as any) : null;
    }
    if (matProfessor !== undefined) {
      plano.professor = matProfessor ? ({ matProfessor } as any) : null;
    }
    return await this.planoRepository.save(plano);
  }

  async remove(matEstudante: string, ano: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(matEstudante, ano);
    const plano = await this.findOne(matEstudante, ano);
    return await this.planoRepository.remove(plano);
  }

  // MongoDB
  async createMongo(createPlanoDto: CreatePlanoDto): Promise<PlanoDocument> {
    const created = new this.planoModel(createPlanoDto);
    return await created.save();
  }

  async findAllMongo(): Promise<PlanoDocument[]> {
    return await this.planoModel.find().exec();
  }

  async findOneMongo(matEstudante: string, ano: number): Promise<PlanoDocument> {
    const plano = await this.planoModel.findOne({ matEstudante, ano }).exec();
    if (!plano) {
      throw new NotFoundException(`Plano para Estudante ${matEstudante} e Ano ${ano} não encontrado no MongoDB`);
    }
    return plano;
  }

  async updateMongo(matEstudante: string, ano: number, updatePlanoDto: UpdatePlanoDto): Promise<PlanoDocument> {
    const updated = await this.planoModel.findOneAndUpdate({ matEstudante, ano }, updatePlanoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Plano para Estudante ${matEstudante} e Ano ${ano} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(matEstudante: string, ano: number): Promise<any> {
    const removed = await this.planoModel.findOneAndDelete({ matEstudante, ano }).exec();
    if (!removed) {
      throw new NotFoundException(`Plano para Estudante ${matEstudante} e Ano ${ano} não encontrado no MongoDB`);
    }
    return removed;
  }
}
