import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateEstudanteDto } from './dto/create-estudante.dto';
import { UpdateEstudanteDto } from './dto/update-estudante.dto';
import { Estudante } from './entities/estudante.entity';
import { EstudanteMongo, EstudanteDocument } from './schemas/estudante.schema';

@Injectable()
export class EstudanteService {
  constructor(
    @InjectRepository(Estudante)
    private readonly estudanteRepository: Repository<Estudante>,
    @InjectModel(EstudanteMongo.name)
    private readonly estudanteModel: Model<EstudanteDocument>,
  ) {}

  // PostgreSQL
  async create(createEstudanteDto: CreateEstudanteDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createEstudanteDto);
    const estudante = this.estudanteRepository.create(createEstudanteDto);
    return await this.estudanteRepository.save(estudante);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.estudanteRepository.find({ relations: ['cpf2'] });
  }

  async findOne(matEstudante: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(matEstudante);
    const estudante = await this.estudanteRepository.findOne({
      where: { matEstudante },
      relations: ['cpf2'],
    });
    if (!estudante) {
      throw new NotFoundException(`Estudante com matrícula ${matEstudante} não encontrado no PostgreSQL`);
    }
    return estudante;
  }

  async update(matEstudante: string, updateEstudanteDto: UpdateEstudanteDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(matEstudante, updateEstudanteDto);
    const estudante = await this.findOne(matEstudante);
    Object.assign(estudante, updateEstudanteDto);
    return await this.estudanteRepository.save(estudante);
  }

  async remove(matEstudante: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(matEstudante);
    const estudante = await this.findOne(matEstudante);
    return await this.estudanteRepository.remove(estudante);
  }

  // MongoDB
  async createMongo(createEstudanteDto: CreateEstudanteDto): Promise<EstudanteDocument> {
    const created = new this.estudanteModel(createEstudanteDto);
    return await created.save();
  }

  async findAllMongo(): Promise<EstudanteDocument[]> {
    return await this.estudanteModel.find().exec();
  }

  async findOneMongo(matEstudante: string): Promise<EstudanteDocument> {
    const estudante = await this.estudanteModel.findOne({ matEstudante }).exec();
    if (!estudante) {
      throw new NotFoundException(`Estudante com matrícula ${matEstudante} não encontrado no MongoDB`);
    }
    return estudante;
  }

  async updateMongo(matEstudante: string, updateEstudanteDto: UpdateEstudanteDto): Promise<EstudanteDocument> {
    const updated = await this.estudanteModel.findOneAndUpdate({ matEstudante }, updateEstudanteDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Estudante com matrícula ${matEstudante} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(matEstudante: string): Promise<any> {
    const removed = await this.estudanteModel.findOneAndDelete({ matEstudante }).exec();
    if (!removed) {
      throw new NotFoundException(`Estudante com matrícula ${matEstudante} não encontrado no MongoDB`);
    }
    return removed;
  }
}
