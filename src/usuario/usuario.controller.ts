import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Controller(['usuario', 'mongo/usuario'])
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.usuarioService.create(createUsuarioDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.usuarioService.findAll(this.resolveDb(db, req));
  }

  @Get(':cpf')
  findOne(@Param('cpf') cpf: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.usuarioService.findOne(cpf, this.resolveDb(db, req));
  }

  @Patch(':cpf')
  update(@Param('cpf') cpf: string, @Body() updateUsuarioDto: UpdateUsuarioDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.usuarioService.update(cpf, updateUsuarioDto, this.resolveDb(db, req));
  }

  @Delete(':cpf')
  remove(@Param('cpf') cpf: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.usuarioService.remove(cpf, this.resolveDb(db, req));
  }
}
