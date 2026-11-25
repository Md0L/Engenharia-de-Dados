import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { HorarioService } from './horario.service';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Controller(['horario', 'mongo/horario'])
export class HorarioController {
  constructor(private readonly horarioService: HorarioService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createHorarioDto: CreateHorarioDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.horarioService.create(createHorarioDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.horarioService.findAll(this.resolveDb(db, req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.horarioService.findOne(+id, this.resolveDb(db, req));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHorarioDto: UpdateHorarioDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.horarioService.update(+id, updateHorarioDto, this.resolveDb(db, req));
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.horarioService.remove(+id, this.resolveDb(db, req));
  }
}
