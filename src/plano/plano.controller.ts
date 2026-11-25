import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { PlanoService } from './plano.service';
import { CreatePlanoDto } from './dto/create-plano.dto';
import { UpdatePlanoDto } from './dto/update-plano.dto';

@Controller(['plano', 'mongo/plano'])
export class PlanoController {
  constructor(private readonly planoService: PlanoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createPlanoDto: CreatePlanoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.planoService.create(createPlanoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.planoService.findAll(this.resolveDb(db, req));
  }

  @Get(':matEstudante/:ano')
  findOne(@Param('matEstudante') matEstudante: string, @Param('ano') ano: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.planoService.findOne(matEstudante, +ano, this.resolveDb(db, req));
  }

  @Patch(':matEstudante/:ano')
  update(
    @Param('matEstudante') matEstudante: string,
    @Param('ano') ano: string,
    @Body() updatePlanoDto: UpdatePlanoDto,
    @Query('db') db?: string,
    @Req() req?: Request,
  ) {
    return this.planoService.update(matEstudante, +ano, updatePlanoDto, this.resolveDb(db, req));
  }

  @Delete(':matEstudante/:ano')
  remove(@Param('matEstudante') matEstudante: string, @Param('ano') ano: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.planoService.remove(matEstudante, +ano, this.resolveDb(db, req));
  }
}
