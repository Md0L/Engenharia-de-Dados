import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProjetoDto } from './dto/create-projeto.dto';
import { UpdateProjetoDto } from './dto/update-projeto.dto';
import { Projeto } from './entities/projeto.entity';
import { ProjetoMongo, ProjetoDocument } from './schemas/projeto.schema';

@Injectable()
export class ProjetoService {
  constructor(
    @InjectRepository(Projeto)
    private readonly projetoRepository: Repository<Projeto>,
    @InjectModel(ProjetoMongo.name)
    private readonly projetoModel: Model<ProjetoDocument>,
  ) {}

  // PostgreSQL
  async create(createProjetoDto: CreateProjetoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createProjetoDto);
    const projeto = this.projetoRepository.create(createProjetoDto);
    return await this.projetoRepository.save(projeto);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.projetoRepository.find();
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const projeto = await this.projetoRepository.findOne({ where: { idProjeto: id } });
    if (!projeto) {
      throw new NotFoundException(`Projeto #${id} não encontrado no PostgreSQL`);
    }
    return projeto;
  }

  async update(id: number, updateProjetoDto: UpdateProjetoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateProjetoDto);
    const projeto = await this.findOne(id);
    Object.assign(projeto, updateProjetoDto);
    return await this.projetoRepository.save(projeto);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const projeto = await this.findOne(id);
    return await this.projetoRepository.remove(projeto);
  }

  // MongoDB
  async createMongo(createProjetoDto: CreateProjetoDto): Promise<ProjetoDocument> {
    const created = new this.projetoModel(createProjetoDto);
    return await created.save();
  }

  async findAllMongo(): Promise<ProjetoDocument[]> {
    return await this.projetoModel.find().exec();
  }

  async findOneMongo(idProjeto: number): Promise<ProjetoDocument> {
    const projeto = await this.projetoModel.findOne({ idProjeto }).exec();
    if (!projeto) {
      throw new NotFoundException(`Projeto #${idProjeto} não encontrado no MongoDB`);
    }
    return projeto;
  }

  async updateMongo(idProjeto: number, updateProjetoDto: UpdateProjetoDto): Promise<ProjetoDocument> {
    const updated = await this.projetoModel.findOneAndUpdate({ idProjeto }, updateProjetoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Projeto #${idProjeto} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idProjeto: number): Promise<any> {
    const removed = await this.projetoModel.findOneAndDelete({ idProjeto }).exec();
    if (!removed) {
      throw new NotFoundException(`Projeto #${idProjeto} não encontrado no MongoDB`);
    }
    return removed;
  }
}
