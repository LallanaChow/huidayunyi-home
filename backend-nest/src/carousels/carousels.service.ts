import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CarouselsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.carousel.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });
  }

  async create(data: any) {
    return this.prisma.carousel.create({ data });
  }

  async update(id: number, data: any) {
    return this.prisma.carousel.update({ where: { id }, data });
  }

  async delete(id: number) {
    await this.prisma.carousel.delete({ where: { id } });
    return { success: true };
  }
}
