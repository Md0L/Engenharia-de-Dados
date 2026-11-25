import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateVinculoDto } from './dto/create-vinculo.dto';
import { UpdateVinculoDto } from './dto/update-vinculo.dto';
import { Vinculo } from './entities/vinculo.entity';
import { VinculoMongo, VinculoDocument } from './schemas/vinculo.schema';

@Injectable()
export class VinculoService {
  constructor(
    @InjectRepository(Vinculo)
    private readonly vinculoRepository: Repository<Vinculo>,
    @InjectModel(VinculoMongo.name)
    private readonly vinculoModel: Model<VinculoDocument>,
  ) {}

  // PostgreSQL
  async create(createVinculoDto: CreateVinculoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createVinculoDto);
    const { curso, matEstudante, ...rest } = createVinculoDto;
    const vinculo = this.vinculoRepository.create({
      ...rest,
      ...(curso ? { curso: { idcurso: curso } as any } : {}),
      ...(matEstudante ? { matEstudante: { matEstudante } as any } : {}),
    });
    return await this.vinculoRepository.save(vinculo);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.vinculoRepository.find({ relations: ['curso', 'matEstudante'] });
  }

  async findOne(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(id);
    const vinculo = await this.vinculoRepository.findOne({
      where: { idvinculo: id },
      relations: ['curso', 'matEstudante'],
    });
    if (!vinculo) {
      throw new NotFoundException(`Vínculo #${id} não encontrado no PostgreSQL`);
    }
    return vinculo;
  }

  async update(id: number, updateVinculoDto: UpdateVinculoDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(id, updateVinculoDto);
    const vinculo = await this.findOne(id);
    const { curso, matEstudante, ...rest } = updateVinculoDto;
    Object.assign(vinculo, rest);
    if (curso !== undefined) {
      vinculo.curso = curso ? ({ idcurso: curso } as any) : null;
    }
    if (matEstudante !== undefined) {
      vinculo.matEstudante = matEstudante ? ({ matEstudante } as any) : null;
    }
    return await this.vinculoRepository.save(vinculo);
  }

  async remove(id: number, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(id);
    const vinculo = await this.findOne(id);
    return await this.vinculoRepository.remove(vinculo);
  }

  // MongoDB
  async createMongo(createVinculoDto: CreateVinculoDto): Promise<VinculoDocument> {
    let idvinculo = (createVinculoDto as any).idvinculo;
    if (!idvinculo) {
      const last = await this.vinculoModel.findOne().sort({ idvinculo: -1 }).exec();
      idvinculo = (last && last.idvinculo ? last.idvinculo : 0) + 1;
    }
    const created = new this.vinculoModel({ ...createVinculoDto, idvinculo });
    return await created.save();
  }

  async findAllMongo(): Promise<VinculoDocument[]> {
    return await this.vinculoModel.find().exec();
  }

  async findOneMongo(idvinculo: number): Promise<VinculoDocument> {
    const vinculo = await this.vinculoModel.findOne({ idvinculo }).exec();
    if (!vinculo) {
      throw new NotFoundException(`Vínculo #${idvinculo} não encontrado no MongoDB`);
    }
    return vinculo;
  }

  async updateMongo(idvinculo: number, updateVinculoDto: UpdateVinculoDto): Promise<VinculoDocument> {
    const updated = await this.vinculoModel.findOneAndUpdate({ idvinculo }, updateVinculoDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Vínculo #${idvinculo} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(idvinculo: number): Promise<any> {
    const removed = await this.vinculoModel.findOneAndDelete({ idvinculo }).exec();
    if (!removed) {
      throw new NotFoundException(`Vínculo #${idvinculo} não encontrado no MongoDB`);
    }
    return removed;
  }
}
