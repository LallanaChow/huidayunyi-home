import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { NewsService } from './news.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get('api/news')
  findAll(@Query() query: { category?: string; search?: string; page?: string; limit?: string }) {
    return this.newsService.findAll(query);
  }

  @Get('api/news/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.newsService.findOne(id);
  }

  @Post('api/admin/news')
  @UseGuards(JwtAuthGuard)
  create(@Body() body: any) {
    return this.newsService.create(body);
  }

  @Put('api/admin/news/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.newsService.update(id, body);
  }

  @Delete('api/admin/news/:id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.newsService.delete(id);
  }
}
