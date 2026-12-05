import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { SemestreService } from './semestre.service';
import { CreateSemestreDto } from './dto/create-semestre.dto';
import { UpdateSemestreDto } from './dto/update-semestre.dto';

@Controller(['semestre', 'mongo/semestre'])
export class SemestreController {
  constructor(private readonly semestreService: SemestreService) {}

  private resolveDb(queryDb?: string, req?: Request): string {
    if (queryDb) return queryDb.toLowerCase();
    if (req && req.originalUrl && req.originalUrl.includes('/mongo/')) return 'mongo';
    return 'postgres';
  }

  @Post()
  create(@Body() createSemestreDto: CreateSemestreDto, @Query('db') db?: string, @Req() req?: Request) {
    return this.semestreService.create(createSemestreDto, this.resolveDb(db, req));
  }

  @Get()
  findAll(@Query('db') db?: string, @Req() req?: Request) {
    return this.semestreService.findAll(this.resolveDb(db, req));
  }

  @Get(':ano/:semestre')
  findOne(@Param('ano') ano: string, @Param('semestre') semestre: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.semestreService.findOne(+ano, +semestre, this.resolveDb(db, req));
  }

  @Patch(':ano/:semestre')
  update(
    @Param('ano') ano: string,
    @Param('semestre') semestre: string,
    @Body() updateSemestreDto: UpdateSemestreDto,
    @Query('db') db?: string,
    @Req() req?: Request,
  ) {
    return this.semestreService.update(+ano, +semestre, updateSemestreDto, this.resolveDb(db, req));
  }

  @Delete(':ano/:semestre')
  remove(@Param('ano') ano: string, @Param('semestre') semestre: string, @Query('db') db?: string, @Req() req?: Request) {
    return this.semestreService.remove(+ano, +semestre, this.resolveDb(db, req));
  }
}
