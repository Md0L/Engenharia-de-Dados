import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAlocacaoDto } from './dto/create-alocacao.dto';
import { UpdateAlocacaoDto } from './dto/update-alocacao.dto';
import { Alocacao } from './entities/alocacao.entity';
import { AlocacaoMongo, AlocacaoDocument } from './schemas/alocacao.schema';

@Injectable()
export class AlocacaoService {
  constructor(
    @InjectRepository(Alocacao)
    private readonly alocacaoRepository: Repository<Alocacao>,
    @InjectModel(AlocacaoMongo.name)
    private readonly alocacaoModel: Model<AlocacaoDocument>,
  ) {}

  // PostgreSQL
  async create(createAlocacaoDto: CreateAlocacaoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createAlocacaoDto);
    const alocacao = this.alocacaoRepository.create(createAlocacaoDto);
    return await this.alocacaoRepository.save(alocacao);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.alocacaoRepository.find();
  }

  async findOne(idTurma: number, idHorario: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(idTurma, idHorario);
    const alocacao = await this.alocacaoRepository.findOne({
      where: { idTurma, idHorario },
    });
    if (!alocacao) {
      throw new NotFoundException(`Alocação para Turma ${idTurma} e Horário ${idHorario} não encontrada no PostgreSQL`);
    }
    return alocacao;
  }

  async update(idTurma: number, idHorario: number, updateAlocacaoDto: UpdateAlocacaoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(idTurma, idHorario, updateAlocacaoDto);
    const alocacao = await this.findOne(idTurma, idHorario);
    Object.assign(alocacao, updateAlocacaoDto);
    return await this.alocacaoRepository.save(alocacao);
  }

  async remove(idTurma: number, idHorario: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(idTurma, idHorario);
    const alocacao = await this.findOne(idTurma, idHorario);
    return await this.alocacaoRepository.remove(alocacao);
  }

  // MongoDB
  async createMongo(createAlocacaoDto: CreateAlocacaoDto): Promise<AlocacaoDocument> {
    const created = new this.alocacaoModel(createAlocacaoDto);
    return await created.save();
  }

  async findAllMongo(): Promise<AlocacaoDocument[]> {
    return await this.alocacaoModel.find().exec();
  }

  async findOneMongo(idTurma: number, idHorario: number): Promise<AlocacaoDocument> {
    const alocacao = await this.alocacaoModel.findOne({ idTurma, idHorario }).exec();
    if (!alocacao) {
      throw new NotFoundException(`Alocação para Turma ${idTurma} e Horário ${idHorario} não encontrada no MongoDB`);
    }
    return alocacao;
  }

  async updateMongo(idTurma: number, idHorario: number, updateAlocacaoDto: UpdateAlocacaoDto): Promise<AlocacaoDocument> {
    const updated = await this.alocacaoModel.findOneAndUpdate({ idTurma, idHorario }, updateAlocacaoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Alocação para Turma ${idTurma} e Horário ${idHorario} não encontrada no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idTurma: number, idHorario: number): Promise<any> {
    const removed = await this.alocacaoModel.findOneAndDelete({ idTurma, idHorario }).exec();
    if (!removed) {
      throw new NotFoundException(`Alocação para Turma ${idTurma} e Horário ${idHorario} não encontrada no MongoDB`);
    }
    return removed;
  }
}
