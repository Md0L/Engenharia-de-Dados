import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { Curso } from './entities/curso.entity';
import { CursoMongo, CursoDocument } from './schemas/curso.schema';

@Injectable()
export class CursoService {
  constructor(
    @InjectRepository(Curso)
    private readonly cursoRepository: Repository<Curso>,
    @InjectModel(CursoMongo.name)
    private readonly cursoModel: Model<CursoDocument>,
  ) {}

  // PostgreSQL
  async create(createCursoDto: CreateCursoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createCursoDto);
    const curso = this.cursoRepository.create(createCursoDto);
    return await this.cursoRepository.save(curso);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.cursoRepository.find();
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const curso = await this.cursoRepository.findOne({ where: { idcurso: id } });
    if (!curso) {
      throw new NotFoundException(`Curso #${id} não encontrado no PostgreSQL`);
    }
    return curso;
  }

  async update(id: number, updateCursoDto: UpdateCursoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateCursoDto);
    const curso = await this.findOne(id);
    Object.assign(curso, updateCursoDto);
    return await this.cursoRepository.save(curso);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const curso = await this.findOne(id);
    return await this.cursoRepository.remove(curso);
  }

  // MongoDB
  async createMongo(createCursoDto: CreateCursoDto): Promise<CursoDocument> {
    let idcurso = (createCursoDto as any).idcurso;
    if (!idcurso) {
      const last = await this.cursoModel.findOne().sort({ idcurso: -1 }).exec();
      idcurso = (last && last.idcurso ? last.idcurso : 0) + 1;
    }
    const created = new this.cursoModel({ ...createCursoDto, idcurso });
    return await created.save();
  }

  async findAllMongo(): Promise<CursoDocument[]> {
    return await this.cursoModel.find().exec();
  }

  async findOneMongo(idcurso: number): Promise<CursoDocument> {
    const curso = await this.cursoModel.findOne({ idcurso }).exec();
    if (!curso) {
      throw new NotFoundException(`Curso #${idcurso} não encontrado no MongoDB`);
    }
    return curso;
  }

  async updateMongo(idcurso: number, updateCursoDto: UpdateCursoDto): Promise<CursoDocument> {
    const updated = await this.cursoModel.findOneAndUpdate({ idcurso }, updateCursoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Curso #${idcurso} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idcurso: number): Promise<any> {
    const removed = await this.cursoModel.findOneAndDelete({ idcurso }).exec();
    if (!removed) {
      throw new NotFoundException(`Curso #${idcurso} não encontrado no MongoDB`);
    }
    return removed;
  }
}
