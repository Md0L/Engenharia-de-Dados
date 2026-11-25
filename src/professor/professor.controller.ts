import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { ProfessorService } from './professor.service';
import { CreateProfessorDto } from './dto/create-professor.dto';
import { UpdateProfessorDto } from './dto/update-professor.dto';

@Controller(['professor', 'mongo/professor'])
export class ProfessorController {
  constructor(private readonly professorService: ProfessorService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createProfessorDto: CreateProfessorDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.professorService.create(createProfessorDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.professorService.findAll(this.resolveDb(db, req));
  }

  @Get(':matProfessor')
  findOne(@Param('matProfessor') matProfessor: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.professorService.findOne(matProfessor, this.resolveDb(db, req));
  }

  @Patch(':matProfessor')
  update(@Param('matProfessor') matProfessor: string, @Body() updateProfessorDto: UpdateProfessorDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.professorService.update(matProfessor, updateProfessorDto, this.resolveDb(db, req));
  }

  @Delete(':matProfessor')
  remove(@Param('matProfessor') matProfessor: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.professorService.remove(matProfessor, this.resolveDb(db, req));
  }
}
