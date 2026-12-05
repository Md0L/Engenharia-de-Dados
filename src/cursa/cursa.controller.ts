import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { CursaService } from './cursa.service';
import { CreateCursaDto } from './dto/create-cursa.dto';
import { UpdateCursaDto } from './dto/update-cursa.dto';

@Controller(['cursa', 'mongo/cursa'])
export class CursaController {
  constructor(private readonly cursaService: CursaService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createCursaDto: CreateCursaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursaService.create(createCursaDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.cursaService.findAll(this.resolveDb(db, req));
  }

  @Get(':matEstudante/:idTurma')
  findOne(@Param('matEstudante') matEstudante: string, @Param('idTurma') idTurma: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursaService.findOne(matEstudante, +idTurma, this.resolveDb(db, req));
  }

  @Patch(':matEstudante/:idTurma')
  update(
    @Param('matEstudante') matEstudante: string,
    @Param('idTurma') idTurma: string,
    @Body() updateCursaDto: UpdateCursaDto,
    @Query('db') db?: string,
    @Req() req?: Request,
  ) {
    return this.cursaService.update(matEstudante, +idTurma, updateCursaDto, this.resolveDb(db, req));
  }

  @Delete(':matEstudante/:idTurma')
  remove(@Param('matEstudante') matEstudante: string, @Param('idTurma') idTurma: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.cursaService.remove(matEstudante, +idTurma, this.resolveDb(db, req));
  }
}
