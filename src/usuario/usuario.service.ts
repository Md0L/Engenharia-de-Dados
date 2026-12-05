import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { UsuarioMongo, UsuarioDocument } from './schemas/usuario.schema';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectModel(UsuarioMongo.name)
    private readonly usuarioModel: Model<UsuarioDocument>,
  ) {}

  // PostgreSQL
  async create(createUsuarioDto: CreateUsuarioDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.createMongo(createUsuarioDto);
    const usuario = this.usuarioRepository.create(createUsuarioDto);
    return await this.usuarioRepository.save(usuario);
  }

  async findAll(db?: string): Promise<any[]> {
    if (db === 'mongo') return this.findAllMongo();
    return await this.usuarioRepository.find();
  }

  async findOne(cpf: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.findOneMongo(cpf);
    const usuario = await this.usuarioRepository.findOne({ where: { cpf } });
    if (!usuario) {
      throw new NotFoundException(`Usuário com CPF ${cpf} não encontrado no PostgreSQL`);
    }
    return usuario;
  }

  async update(cpf: string, updateUsuarioDto: UpdateUsuarioDto, db?: string): Promise<any> {
    if (db === 'mongo') return this.updateMongo(cpf, updateUsuarioDto);
    const usuario = await this.findOne(cpf);
    Object.assign(usuario, updateUsuarioDto);
    return await this.usuarioRepository.save(usuario);
  }

  async remove(cpf: string, db?: string): Promise<any> {
    if (db === 'mongo') return this.removeMongo(cpf);
    const usuario = await this.findOne(cpf);
    return await this.usuarioRepository.remove(usuario);
  }

  // MongoDB
  async createMongo(createUsuarioDto: CreateUsuarioDto): Promise<UsuarioDocument> {
    const created = new this.usuarioModel(createUsuarioDto);
    return await created.save();
  }

  async findAllMongo(): Promise<UsuarioDocument[]> {
    return await this.usuarioModel.find().exec();
  }

  async findOneMongo(cpf: string): Promise<UsuarioDocument> {
    const usuario = await this.usuarioModel.findOne({ cpf }).exec();
    if (!usuario) {
      throw new NotFoundException(`Usuário com CPF ${cpf} não encontrado no MongoDB`);
    }
    return usuario;
  }

  async updateMongo(cpf: string, updateUsuarioDto: UpdateUsuarioDto): Promise<UsuarioDocument> {
    const updated = await this.usuarioModel.findOneAndUpdate({ cpf }, updateUsuarioDto, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Usuário com CPF ${cpf} não encontrado no MongoDB`);
    }
    return updated;
  }

  async removeMongo(cpf: string): Promise<any> {
    const removed = await this.usuarioModel.findOneAndDelete({ cpf }).exec();
    if (!removed) {
      throw new NotFoundException(`Usuário com CPF ${cpf} não encontrado no MongoDB`);
    }
    return removed;
  }
}
