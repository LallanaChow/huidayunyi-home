import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post('api/messages')
  create(@Body() body: { name: string; company?: string; phone: string; email?: string; subject?: string; message: string }) {
    return this.messagesService.create(body);
  }

  @Get('api/admin/messages')
  @UseGuards(JwtAuthGuard)
  findAll(@Query() query: { isRead?: string; page?: string; limit?: string }) {
    return this.messagesService.findAll(query);
  }

  @Get('api/admin/messages/unread-count')
  @UseGuards(JwtAuthGuard)
  getUnreadCount() {
    return this.messagesService.getUnreadCount();
  }

  @Put('api/admin/messages/:id/read')
  @UseGuards(JwtAuthGuard)
  markAsRead(@Param('id', ParseIntPipe) id: number) {
    return this.messagesService.markAsRead(id);
  }

  @Delete('api/admin/messages/:id')
  @UseGuards(JwtAuthGuard)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.messagesService.delete(id);
  }
}
