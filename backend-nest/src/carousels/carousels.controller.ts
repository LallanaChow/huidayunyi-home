import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, ParseIntPipe } from '@nestjs/common';
import { CarouselsService } from './carousels.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class CarouselsController {
  constructor(private readonly carouselsService: CarouselsService) {}

  @Get('api/carousels')
  findAll() {
    return this.carouselsService.findAll();
  }

  @Post('api/admin/carousels')
  @UseGuards(JwtAuthGuard)
  create(@Body() body: any) {
    return this.carouselsService.create(body);
  }

  @Put('api/admin/carousels/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.carouselsService.update(id, body);
  }

  @Delete('api/admin/carousels/:id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.carouselsService.delete(id);
  }
}
