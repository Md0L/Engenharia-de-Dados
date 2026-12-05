import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { SalaService } from './sala.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';

@Controller(['sala', 'mongo/sala'])
export class SalaController {
  constructor(private readonly salaService: SalaService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createSalaDto: CreateSalaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.salaService.create(createSalaDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.salaService.findAll(this.resolveDb(db, req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.salaService.findOne(+id, this.resolveDb(db, req));
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSalaDto: UpdateSalaDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.salaService.update(+id, updateSalaDto, this.resolveDb(db, req));
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.salaService.remove(+id, this.resolveDb(db, req));
  }
}
