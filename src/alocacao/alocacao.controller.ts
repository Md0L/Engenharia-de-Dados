import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { AlocacaoService } from './alocacao.service';
import { CreateAlocacaoDto } from './dto/create-alocacao.dto';
import { UpdateAlocacaoDto } from './dto/update-alocacao.dto';

@Controller(['alocacao', 'mongo/alocacao'])
export class AlocacaoController {
  constructor(private readonly alocacaoService: AlocacaoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createAlocacaoDto: CreateAlocacaoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.alocacaoService.create(createAlocacaoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.alocacaoService.findAll(this.resolveDb(db, req));
  }

  @Get(':idTurma/:idHorario')
  findOne(@Param('idTurma') idTurma: string, @Param('idHorario') idHorario: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.alocacaoService.findOne(+idTurma, +idHorario, this.resolveDb(db, req));
  }

  @Patch(':idTurma/:idHorario')
  update(
    @Param('idTurma') idTurma: string,
    @Param('idHorario') idHorario: string,
    @Body() updateAlocacaoDto: UpdateAlocacaoDto,
    @Query('db') db?: string,
    @Req() req?: Request,
  ) {
    return this.alocacaoService.update(+idTurma, +idHorario, updateAlocacaoDto, this.resolveDb(db, req));
  }

  @Delete(':idTurma/:idHorario')
  remove(@Param('idTurma') idTurma: string, @Param('idHorario') idHorario: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.alocacaoService.remove(+idTurma, +idHorario, this.resolveDb(db, req));
  }
}
