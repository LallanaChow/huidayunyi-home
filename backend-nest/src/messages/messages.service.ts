import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; company?: string; phone: string; email?: string; subject?: string; message: string }) {
    if (!data.name || !data.phone || !data.message) {
      throw new Error('姓名、电话和留言内容为必填项');
    }
    return this.prisma.message.create({ data });
  }

  async findAll(query: { isRead?: string; page?: string; limit?: string }) {
    const where: any = {};
    if (query.isRead !== undefined) where.isRead = query.isRead === 'true';
    const pageNum = Math.max(1, parseInt(query.page || '1'));
    const limitNum = Math.max(1, parseInt(query.limit || '20'));

    const [data, total] = await Promise.all([
      this.prisma.message.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
      }),
      this.prisma.message.count({ where }),
    ]);

    return { data, total, page: pageNum, totalPages: Math.ceil(total / limitNum) };
  }

  async getUnreadCount() {
    const count = await this.prisma.message.count({ where: { isRead: false } });
    return { count };
  }

  async markAsRead(id: number) {
    return this.prisma.message.update({ where: { id }, data: { isRead: true } });
  }

  async delete(id: number) {
    await this.prisma.message.delete({ where: { id } });
    return { success: true };
  }
}
