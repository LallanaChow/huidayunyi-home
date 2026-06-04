import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.application.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async create(data: any) {
    return this.prisma.application.create({ data });
  }

  async update(id: number, data: any) {
    return this.prisma.application.update({ where: { id }, data });
  }

  async delete(id: number) {
    await this.prisma.application.delete({ where: { id } });
    return { success: true };
  }
}
