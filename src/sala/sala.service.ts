import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { Sala } from './entities/sala.entity';
import { SalaMongo, SalaDocument } from './schemas/sala.schema';

@Injectable()
export class SalaService {
  constructor(
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
    @InjectModel(SalaMongo.name)
    private readonly salaModel: Model<SalaDocument>,
  ) {}

  // PostgreSQL
  async create(createSalaDto: CreateSalaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createSalaDto);
    const sala = this.salaRepository.create(createSalaDto);
    return await this.salaRepository.save(sala);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.salaRepository.find();
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const sala = await this.salaRepository.findOne({ where: { idSala: id } });
    if (!sala) {
      throw new NotFoundException(`Sala #${id} não encontrada no PostgreSQL`);
    }
    return sala;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateSalaDto);
    const sala = await this.findOne(id);
    Object.assign(sala, updateSalaDto);
    return await this.salaRepository.save(sala);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const sala = await this.findOne(id);
    return await this.salaRepository.remove(sala);
  }

  // MongoDB
  async createMongo(createSalaDto: CreateSalaDto): Promise<SalaDocument> {
    let idSala = (createSalaDto as any).idSala;
    if (!idSala) {
      const last = await this.salaModel.findOne().sort({ idSala: -1 }).exec();
      idSala = (last && last.idSala ? last.idSala : 0) + 1;
    }
    const created = new this.salaModel({ ...createSalaDto, idSala });
    return await created.save();
  }

  async findAllMongo(): Promise<SalaDocument[]> {
    return await this.salaModel.find().exec();
  }

  async findOneMongo(idSala: number): Promise<SalaDocument> {
    const sala = await this.salaModel.findOne({ idSala }).exec();
    if (!sala) {
      throw new NotFoundException(`Sala #${idSala} não encontrada no MongoDB`);
    }
    return sala;
  }

  async updateMongo(idSala: number, updateSalaDto: UpdateSalaDto): Promise<SalaDocument> {
    const updated = await this.salaModel.findOneAndUpdate({ idSala }, updateSalaDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Sala #${idSala} não encontrada no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idSala: number): Promise<any> {
    const removed = await this.salaModel.findOneAndDelete({ idSala }).exec();
    if (!removed) {
      throw new NotFoundException(`Sala #${idSala} não encontrada no MongoDB`);
    }
    return removed;
  }
}
