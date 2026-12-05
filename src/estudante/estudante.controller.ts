import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { EstudanteService } from './estudante.service';
import { CreateEstudanteDto } from './dto/create-estudante.dto';
import { UpdateEstudanteDto } from './dto/update-estudante.dto';

@Controller(['estudante', 'mongo/estudante'])
export class EstudanteController {
  constructor(private readonly estudanteService: EstudanteService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createEstudanteDto: CreateEstudanteDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.estudanteService.create(createEstudanteDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.estudanteService.findAll(this.resolveDb(db, req));
  }

  @Get(':matEstudante')
  findOne(@Param('matEstudante') matEstudante: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.estudanteService.findOne(matEstudante, this.resolveDb(db, req));
  }

  @Patch(':matEstudante')
  update(@Param('matEstudante') matEstudante: string, @Body() updateEstudanteDto: UpdateEstudanteDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.estudanteService.update(matEstudante, updateEstudanteDto, this.resolveDb(db, req));
  }

  @Delete(':matEstudante')
  remove(@Param('matEstudante') matEstudante: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.estudanteService.remove(matEstudante, this.resolveDb(db, req));
  }
}
