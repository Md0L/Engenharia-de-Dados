import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { VinculoService } from './vinculo.service';
import { CreateVinculoDto } from './dto/create-vinculo.dto';
import { UpdateVinculoDto } from './dto/update-vinculo.dto';

@Controller(['vinculo', 'mongo/vinculo'])
export class VinculoController {
  constructor(private readonly vinculoService: VinculoService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createVinculoDto: CreateVinculoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.vinculoService.create(createVinculoDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.vinculoService.findAll(this.resolveDb(db, req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.vinculoService.findOne(+id, this.resolveDb(db, req));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVinculoDto: UpdateVinculoDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.vinculoService.update(+id, updateVinculoDto, this.resolveDb(db, req));
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.vinculoService.remove(+id, this.resolveDb(db, req));
  }
}
