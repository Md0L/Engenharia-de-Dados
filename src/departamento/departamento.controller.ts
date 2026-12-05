import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { DepartamentoService } from './departamento.service';
import { CreateDepartamentoDto } from './dto/create-departamento.dto';
import { UpdateDepartamentoDto } from './dto/update-departamento.dto';

@Controller(['departamento', 'mongo/departamento'])
export class DepartamentoController {
  constructor(private readonly departamentoService: DepartamentoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createDepartamentoDto: CreateDepartamentoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.departamentoService.create(createDepartamentoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.departamentoService.findAll(this.resolveDb(db, req));
  }

  @Get(':codDepto')
  findOne(@Param('codDepto') codDepto: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.departamentoService.findOne(codDepto, this.resolveDb(db, req));
  }

  @Patch(':codDepto')
  update(@Param('codDepto') codDepto: string, @Body() updateDepartamentoDto: UpdateDepartamentoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.departamentoService.update(codDepto, updateDepartamentoDto, this.resolveDb(db, req));
  }

  @Delete(':codDepto')
  remove(@Param('codDepto') codDepto: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.departamentoService.remove(codDepto, this.resolveDb(db, req));
  }
}
