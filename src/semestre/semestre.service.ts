import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSemestreDto } from './dto/create-semestre.dto';
import { UpdateSemestreDto } from './dto/update-semestre.dto';
import { Semestre } from './entities/semestre.entity';
import { SemestreMongo, SemestreDocument } from './schemas/semestre.schema';

@Injectable()
export class SemestreService {
  constructor(
    @InjectRepository(Semestre)
    private readonly semestreRepository: Repository<Semestre>,
    @InjectModel(SemestreMongo.name)
    private readonly semestreModel: Model<SemestreDocument>,
  ) {}

  // PostgreSQL
  async create(createSemestreDto: CreateSemestreDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createSemestreDto);
    const semestre = this.semestreRepository.create(createSemestreDto);
    return await this.semestreRepository.save(semestre);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.semestreRepository.find();
  }

  async findOne(ano: number, semestre: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(ano, semestre);
    const sem = await this.semestreRepository.findOne({ where: { ano, semestre } });
    if (!sem) {
      throw new NotFoundException(`Semestre ${ano}/${semestre} não encontrado no PostgreSQL`);
    }
    return sem;
  }

  async update(ano: number, semestre: number, updateSemestreDto: UpdateSemestreDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(ano, semestre, updateSemestreDto);
    const sem = await this.findOne(ano, semestre);
    Object.assign(sem, updateSemestreDto);
    return await this.semestreRepository.save(sem);
  }

  async remove(ano: number, semestre: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(ano, semestre);
    const sem = await this.findOne(ano, semestre);
    return await this.semestreRepository.remove(sem);
  }

  // MongoDB
  async createMongo(createSemestreDto: CreateSemestreDto): Promise<SemestreDocument> {
    const created = new this.semestreModel(createSemestreDto);
    return await created.save();
  }

  async findAllMongo(): Promise<SemestreDocument[]> {
    return await this.semestreModel.find().exec();
  }

  async findOneMongo(ano: number, semestre: number): Promise<SemestreDocument> {
    const sem = await this.semestreModel.findOne({ ano, semestre }).exec();
    if (!sem) {
      throw new NotFoundException(`Semestre ${ano}/${semestre} não encontrado no MongoDB`);
    }
    return sem;
  }

  async updateMongo(ano: number, semestre: number, updateSemestreDto: UpdateSemestreDto): Promise<SemestreDocument> {
    const updated = await this.semestreModel.findOneAndUpdate({ ano, semestre }, updateSemestreDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Semestre ${ano}/${semestre} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(ano: number, semestre: number): Promise<any> {
    const removed = await this.semestreModel.findOneAndDelete({ ano, semestre }).exec();
    if (!removed) {
      throw new NotFoundException(`Semestre ${ano}/${semestre} não encontrado no MongoDB`);
    }
    return removed;
  }
}
