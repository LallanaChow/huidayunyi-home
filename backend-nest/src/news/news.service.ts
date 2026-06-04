import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { category?: string; search?: string; page?: string; limit?: string }) {
    const where: any = { isPublished: true };
    if (query.category) where.category = query.category;
    if (query.search) {
      where.title = { contains: query.search, mode: 'insensitive' };
    }
    const pageNum = Math.max(1, parseInt(query.page || '1'));
    const limitNum = Math.max(1, parseInt(query.limit || '10'));

    const [data, total] = await Promise.all([
      this.prisma.news.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
      }),
      this.prisma.news.count({ where }),
    ]);

    return { data, total, page: pageNum, totalPages: Math.ceil(total / limitNum) };
  }

  async findOne(id: number) {
    const news = await this.prisma.news.findUnique({ where: { id } });
    if (!news) throw new Error('新闻不存在');
    await this.prisma.news.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
    return news;
  }

  async create(data: any) {
    return this.prisma.news.create({ data });
  }

  async update(id: number, data: any) {
    return this.prisma.news.update({ where: { id }, data });
  }

  async delete(id: number) {
    await this.prisma.news.delete({ where: { id } });
    return { success: true };
  }
}
