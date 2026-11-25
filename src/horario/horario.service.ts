import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';
import { Horario } from './entities/horario.entity';
import { HorarioMongo, HorarioDocument } from './schemas/horario.schema';

@Injectable()
export class HorarioService {
  constructor(
    @InjectRepository(Horario)
    private readonly horarioRepository: Repository<Horario>,
    @InjectModel(HorarioMongo.name)
    private readonly horarioModel: Model<HorarioDocument>,
  ) {}

  // PostgreSQL
  async create(createHorarioDto: CreateHorarioDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createHorarioDto);
    const horario = this.horarioRepository.create(createHorarioDto);
    return await this.horarioRepository.save(horario);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.horarioRepository.find();
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const horario = await this.horarioRepository.findOne({ where: { idHorario: id } });
    if (!horario) {
      throw new NotFoundException(`Horário #${id} não encontrado no PostgreSQL`);
    }
    return horario;
  }

  async update(id: number, updateHorarioDto: UpdateHorarioDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateHorarioDto);
    const horario = await this.findOne(id);
    Object.assign(horario, updateHorarioDto);
    return await this.horarioRepository.save(horario);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const horario = await this.findOne(id);
    return await this.horarioRepository.remove(horario);
  }

  // MongoDB
  async createMongo(createHorarioDto: CreateHorarioDto): Promise<HorarioDocument> {
    let idHorario = (createHorarioDto as any).idHorario;
    if (!idHorario) {
      const last = await this.horarioModel.findOne().sort({ idHorario: -1 }).exec();
      idHorario = (last && last.idHorario ? last.idHorario : 0) + 1;
    }
    const created = new this.horarioModel({ ...createHorarioDto, idHorario });
    return await created.save();
  }

  async findAllMongo(): Promise<HorarioDocument[]> {
    return await this.horarioModel.find().exec();
  }

  async findOneMongo(idHorario: number): Promise<HorarioDocument> {
    const horario = await this.horarioModel.findOne({ idHorario }).exec();
    if (!horario) {
      throw new NotFoundException(`Horário #${idHorario} não encontrado no MongoDB`);
    }
    return horario;
  }

  async updateMongo(idHorario: number, updateHorarioDto: UpdateHorarioDto): Promise<HorarioDocument> {
    const updated = await this.horarioModel.findOneAndUpdate({ idHorario }, updateHorarioDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Horário #${idHorario} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idHorario: number): Promise<any> {
    const removed = await this.horarioModel.findOneAndDelete({ idHorario }).exec();
    if (!removed) {
      throw new NotFoundException(`Horário #${idHorario} não encontrado no MongoDB`);
    }
    return removed;
  }
}
