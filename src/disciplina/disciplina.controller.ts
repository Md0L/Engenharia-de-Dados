import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { DisciplinaService } from './disciplina.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';

@Controller(['disciplina', 'mongo/disciplina'])
export class DisciplinaController {
  constructor(private readonly disciplinaService: DisciplinaService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createDisciplinaDto: CreateDisciplinaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.disciplinaService.create(createDisciplinaDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.disciplinaService.findAll(this.resolveDb(db, req));
  }

  @Get(':codDisc')
  findOne(@Param('codDisc') codDisc: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.disciplinaService.findOne(codDisc, this.resolveDb(db, req));
  }

  @Patch(':codDisc')
  update(@Param('codDisc') codDisc: string, @Body() updateDisciplinaDto: UpdateDisciplinaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.disciplinaService.update(codDisc, updateDisciplinaDto, this.resolveDb(db, req));
  }

  @Delete(':codDisc')
  remove(@Param('codDisc') codDisc: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.disciplinaService.remove(codDisc, this.resolveDb(db, req));
  }
}
