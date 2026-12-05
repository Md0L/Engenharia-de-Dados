import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';
import { Disciplina } from './entities/disciplina.entity';
import { DisciplinaMongo, DisciplinaDocument } from './schemas/disciplina.schema';

@Injectable()
export class DisciplinaService {
  constructor(
    @InjectRepository(Disciplina)
    private readonly disciplinaRepository: Repository<Disciplina>,
    @InjectModel(DisciplinaMongo.name)
    private readonly disciplinaModel: Model<DisciplinaDocument>,
  ) {}

  // PostgreSQL
  async create(createDisciplinaDto: CreateDisciplinaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createDisciplinaDto);
    const { deptoResponsavel, preReq, ...rest } = createDisciplinaDto;
    const disciplina = this.disciplinaRepository.create({
      ...rest,
      ...(deptoResponsavel ? { deptoResponsavel: { codDepto: deptoResponsavel } as any } : {}),
      ...(preReq ? { preReq: { codDisc: preReq } as any } : {}),
    });
    return await this.disciplinaRepository.save(disciplina);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.disciplinaRepository.find({ relations: ['deptoResponsavel', 'preReq'] });
  }

  async findOne(codDisc: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(codDisc);
    const disciplina = await this.disciplinaRepository.findOne({
      where: { codDisc },
      relations: ['deptoResponsavel', 'preReq'],
    });
    if (!disciplina) {
      throw new NotFoundException(`Disciplina ${codDisc} não encontrada no PostgreSQL`);
    }
    return disciplina;
  }

  async update(codDisc: string, updateDisciplinaDto: UpdateDisciplinaDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(codDisc, updateDisciplinaDto);
    const disciplina = await this.findOne(codDisc);
    const { deptoResponsavel, preReq, ...rest } = updateDisciplinaDto;
    Object.assign(disciplina, rest);
    if (deptoResponsavel !== undefined) {
      disciplina.deptoResponsavel = deptoResponsavel ? ({ codDepto: deptoResponsavel } as any) : null;
    }
    if (preReq !== undefined) {
      disciplina.preReq = preReq ? ({ codDisc: preReq } as any) : null;
    }
    return await this.disciplinaRepository.save(disciplina);
  }

  async remove(codDisc: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(codDisc);
    const disciplina = await this.findOne(codDisc);
    return await this.disciplinaRepository.remove(disciplina);
  }

  // MongoDB
  async createMongo(createDisciplinaDto: CreateDisciplinaDto): Promise<DisciplinaDocument> {
    const created = new this.disciplinaModel(createDisciplinaDto);
    return await created.save();
  }

  async findAllMongo(): Promise<DisciplinaDocument[]> {
    return await this.disciplinaModel.find().exec();
  }

  async findOneMongo(codDisc: string): Promise<DisciplinaDocument> {
    const disciplina = await this.disciplinaModel.findOne({ codDisc }).exec();
    if (!disciplina) {
      throw new NotFoundException(`Disciplina ${codDisc} não encontrada no MongoDB`);
    }
    return disciplina;
  }

  async updateMongo(codDisc: string, updateDisciplinaDto: UpdateDisciplinaDto): Promise<DisciplinaDocument> {
    const updated = await this.disciplinaModel.findOneAndUpdate({ codDisc }, updateDisciplinaDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Disciplina ${codDisc} não encontrada no MongoDB`);
    }
    return updated;
  }

  async removeMongo(codDisc: string): Promise<any> {
    const removed = await this.disciplinaModel.findOneAndDelete({ codDisc }).exec();
    if (!removed) {
      throw new NotFoundException(`Disciplina ${codDisc} não encontrada no MongoDB`);
    }
    return removed;
  }
}
