import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProfessorDto } from './dto/create-professor.dto';
import { UpdateProfessorDto } from './dto/update-professor.dto';
import { Professor } from './entities/professor.entity';
import { ProfessorMongo, ProfessorDocument } from './schemas/professor.schema';

@Injectable()
export class ProfessorService {
  constructor(
    @InjectRepository(Professor)
    private readonly professorRepository: Repository<Professor>,
    @InjectModel(ProfessorMongo.name)
    private readonly professorModel: Model<ProfessorDocument>,
  ) {}

  // PostgreSQL
  async create(createProfessorDto: CreateProfessorDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createProfessorDto);
    const { departamento, ...rest } = createProfessorDto;
    const professor = this.professorRepository.create({
      ...rest,
      ...(departamento ? { departamento: { codDepto: departamento } as any } : {}),
    });
    return await this.professorRepository.save(professor);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.professorRepository.find({ relations: ['departamento', 'cpf2'] });
  }

  async findOne(matProfessor: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(matProfessor);
    const professor = await this.professorRepository.findOne({
      where: { matProfessor },
      relations: ['departamento', 'cpf2'],
    });
    if (!professor) {
      throw new NotFoundException(`Professor com matrícula ${matProfessor} não encontrado no PostgreSQL`);
    }
    return professor;
  }

  async update(matProfessor: string, updateProfessorDto: UpdateProfessorDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(matProfessor, updateProfessorDto);
    const professor = await this.findOne(matProfessor);
    const { departamento, ...rest } = updateProfessorDto;
    Object.assign(professor, rest);
    if (departamento !== undefined) {
      professor.departamento = departamento ? ({ codDepto: departamento } as any) : null;
    }
    return await this.professorRepository.save(professor);
  }

  async remove(matProfessor: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(matProfessor);
    const professor = await this.findOne(matProfessor);
    return await this.professorRepository.remove(professor);
  }

  // MongoDB
  async createMongo(createProfessorDto: CreateProfessorDto): Promise<ProfessorDocument> {
    const created = new this.professorModel(createProfessorDto);
    return await created.save();
  }

  async findAllMongo(): Promise<ProfessorDocument[]> {
    return await this.professorModel.find().exec();
  }

  async findOneMongo(matProfessor: string): Promise<ProfessorDocument> {
    const professor = await this.professorModel.findOne({ matProfessor }).exec();
    if (!professor) {
      throw new NotFoundException(`Professor com matrícula ${matProfessor} não encontrado no MongoDB`);
    }
    return professor;
  }

  async updateMongo(matProfessor: string, updateProfessorDto: UpdateProfessorDto): Promise<ProfessorDocument> {
    const updated = await this.professorModel.findOneAndUpdate({ matProfessor }, updateProfessorDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Professor com matrícula ${matProfessor} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(matProfessor: string): Promise<any> {
    const removed = await this.professorModel.findOneAndDelete({ matProfessor }).exec();
    if (!removed) {
      throw new NotFoundException(`Professor com matrícula ${matProfessor} não encontrado no MongoDB`);
    }
    return removed;
  }
}
