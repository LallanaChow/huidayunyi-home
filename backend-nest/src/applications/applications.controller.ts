import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get('api/applications')
  findAll() {
    return this.applicationsService.findAll();
  }

  @Post('api/admin/applications')
  @UseGuards(JwtAuthGuard)
  create(@Body() body: any) {
    return this.applicationsService.create(body);
  }

  @Put('api/admin/applications/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.applicationsService.update(id, body);
  }

  @Delete('api/admin/applications/:id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.applicationsService.delete(id);
  }
}
