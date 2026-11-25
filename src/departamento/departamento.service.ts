import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateDepartamentoDto } from './dto/create-departamento.dto';
import { UpdateDepartamentoDto } from './dto/update-departamento.dto';
import { Departamento } from './entities/departamento.entity';
import { DepartamentoMongo, DepartamentoDocument } from './schemas/departamento.schema';

@Injectable()
export class DepartamentoService {
  constructor(
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
    @InjectModel(DepartamentoMongo.name)
    private readonly departamentoModel: Model<DepartamentoDocument>,
  ) {}

  // PostgreSQL
  async create(createDepartamentoDto: CreateDepartamentoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createDepartamentoDto);
    const { chefe, ...rest } = createDepartamentoDto;
    const depto = this.departamentoRepository.create({
      ...rest,
      ...(chefe ? { chefe: { matProfessor: chefe } as any } : {}),
    });
    return await this.departamentoRepository.save(depto);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.departamentoRepository.find({ relations: ['chefe'] });
  }

  async findOne(codDepto: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(codDepto);
    const depto = await this.departamentoRepository.findOne({
      where: { codDepto },
      relations: ['chefe'],
    });
    if (!depto) {
      throw new NotFoundException(`Departamento com código ${codDepto} não encontrado no PostgreSQL`);
    }
    return depto;
  }

  async update(codDepto: string, updateDepartamentoDto: UpdateDepartamentoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(codDepto, updateDepartamentoDto);
    const depto = await this.findOne(codDepto);
    const { chefe, ...rest } = updateDepartamentoDto;
    Object.assign(depto, rest);
    if (chefe !== undefined) {
      depto.chefe = chefe ? ({ matProfessor: chefe } as any) : null;
    }
    return await this.departamentoRepository.save(depto);
  }

  async remove(codDepto: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(codDepto);
    const depto = await this.findOne(codDepto);
    return await this.departamentoRepository.remove(depto);
  }

  // MongoDB
  async createMongo(createDepartamentoDto: CreateDepartamentoDto): Promise<DepartamentoDocument> {
    const created = new this.departamentoModel(createDepartamentoDto);
    return await created.save();
  }

  async findAllMongo(): Promise<DepartamentoDocument[]> {
    return await this.departamentoModel.find().exec();
  }

  async findOneMongo(codDepto: string): Promise<DepartamentoDocument> {
    const depto = await this.departamentoModel.findOne({ codDepto }).exec();
    if (!depto) {
      throw new NotFoundException(`Departamento com código ${codDepto} não encontrado no MongoDB`);
    }
    return depto;
  }

  async updateMongo(codDepto: string, updateDepartamentoDto: UpdateDepartamentoDto): Promise<DepartamentoDocument> {
    const updated = await this.departamentoModel.findOneAndUpdate({ codDepto }, updateDepartamentoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Departamento com código ${codDepto} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(codDepto: string): Promise<any> {
    const removed = await this.departamentoModel.findOneAndDelete({ codDepto }).exec();
    if (!removed) {
      throw new NotFoundException(`Departamento com código ${codDepto} não encontrado no MongoDB`);
    }
    return removed;
  }
}
