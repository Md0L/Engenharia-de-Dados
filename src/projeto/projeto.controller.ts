import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { ProjetoService } from './projeto.service';
import { CreateProjetoDto } from './dto/create-projeto.dto';
import { UpdateProjetoDto } from './dto/update-projeto.dto';

@Controller(['projeto', 'mongo/projeto'])
export class ProjetoController {
  constructor(private readonly projetoService: ProjetoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createProjetoDto: CreateProjetoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.projetoService.create(createProjetoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.projetoService.findAll(this.resolveDb(db, req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.projetoService.findOne(+id, this.resolveDb(db, req));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProjetoDto: UpdateProjetoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.projetoService.update(+id, updateProjetoDto, this.resolveDb(db, req));
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.projetoService.remove(+id, this.resolveDb(db, req));
  }
}
