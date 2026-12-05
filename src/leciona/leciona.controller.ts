import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { LecionaService } from './leciona.service';
import { CreateLecionaDto } from './dto/create-leciona.dto';
import { UpdateLecionaDto } from './dto/update-leciona.dto';

@Controller(['leciona', 'mongo/leciona'])
export class LecionaController {
  constructor(private readonly lecionaService: LecionaService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createLecionaDto: CreateLecionaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.lecionaService.create(createLecionaDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.lecionaService.findAll(this.resolveDb(db, req));
  }

  @Get(':idTurma/:matProfessor')
  findOne(@Param('idTurma') idTurma: string, @Param('matProfessor') matProfessor: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.lecionaService.findOne(+idTurma, matProfessor, this.resolveDb(db, req));
  }

  @Patch(':idTurma/:matProfessor')
  update(
    @Param('idTurma') idTurma: string,
    @Param('matProfessor') matProfessor: string,
    @Body() updateLecionaDto: UpdateLecionaDto,
    @Query('db') db?: string,
    @Req() req?: Request,
  ) {
    return this.lecionaService.update(+idTurma, matProfessor, updateLecionaDto, this.resolveDb(db, req));
  }

  @Delete(':idTurma/:matProfessor')
  remove(@Param('idTurma') idTurma: string, @Param('matProfessor') matProfessor: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.lecionaService.remove(+idTurma, matProfessor, this.resolveDb(db, req));
  }
}
