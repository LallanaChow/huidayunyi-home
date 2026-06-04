import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('api/products')
  findAll(@Query() query: { category?: string; search?: string }) {
    return this.productsService.findAll(query);
  }

  @Get('api/products/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Post('api/admin/products')
  @UseGuards(JwtAuthGuard)
  create(@Body() body: any) {
    return this.productsService.create(body);
  }

  @Put('api/admin/products/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.productsService.update(id, body);
  }

  @Delete('api/admin/products/:id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.delete(id);
  }
}
