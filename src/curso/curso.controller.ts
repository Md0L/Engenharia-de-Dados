import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { CursoService } from './curso.service';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';

@Controller(['curso', 'mongo/curso'])
export class CursoController {
  constructor(private readonly cursoService: CursoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createCursoDto: CreateCursoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursoService.create(createCursoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.cursoService.findAll(this.resolveDb(db, req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursoService.findOne(+id, this.resolveDb(db, req));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCursoDto: UpdateCursoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursoService.update(+id, updateCursoDto, this.resolveDb(db, req));
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursoService.remove(+id, this.resolveDb(db, req));
  }
}
