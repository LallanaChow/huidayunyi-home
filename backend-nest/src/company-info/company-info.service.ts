import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompanyInfoService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const info = await this.prisma.companyInfo.findMany();
    const infoObj: Record<string, string> = {};
    info.forEach(item => {
      infoObj[item.key] = item.value;
    });
    return infoObj;
  }

  async update(data: Record<string, string>) {
    for (const [key, value] of Object.entries(data)) {
      await this.prisma.companyInfo.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });
    }
    return { success: true };
  }
}
