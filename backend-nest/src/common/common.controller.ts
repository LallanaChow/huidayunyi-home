import { Controller, Get, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('api')
export class CommonController {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  @Get('health')
  health() {
    return { status: 'ok', message: 'API服务运行正常' };
  }

  @Get('stats')
  stats() {
    return [
      { value: '50+', label: '专业产线' },
      { value: '20+', label: '专利技术' },
      { value: '100+', label: '检测项目' },
      { value: '500+', label: '服务客户' },
    ];
  }

  @Get('capabilities')
  capabilities() {
    return [
      {
        icon: 'Cpu', title: '研发设计', description: '拥有专业的研发团队和先进的设计工具',
        features: ['CAD/CAM设计', '有限元分析', '材料科学研究', '产品优化'],
      },
      {
        icon: 'Wrench', title: '精密制造', description: '配备高精度加工设备和自动化生产线',
        features: ['CNC加工', '自动化装配', '精密检测', '质量控制'],
      },
      {
        icon: 'FlaskConical', title: '测试验证', description: '完善的测试体系确保产品可靠性',
        features: ['压力测试', '环境模拟', '疲劳试验', '性能验证'],
      },
      {
        icon: 'FileCheck', title: '技术服务', description: '提供全方位的技术支持和解决方案',
        features: ['安装指导', '技术培训', '售后支持', '定制服务'],
      },
    ];
  }

  @Get('process-steps')
  processSteps() {
    return [
      { title: '需求沟通', description: '深入了解客户需求，制定个性化解决方案' },
      { title: '方案设计', description: '专业团队进行产品设计和技术方案制定' },
      { title: '生产制造', description: '精密加工制造，严格质量管控' },
      { title: '测试验证', description: '全面测试确保产品性能符合要求' },
      { title: '交付服务', description: '准时交付，提供安装指导和技术支持' },
    ];
  }

  @Get('certifications')
  certifications() {
    return [
      { name: 'ISO 9001', description: '质量管理体系认证' },
      { name: 'AS9100', description: '航空航天质量管理体系' },
      { name: 'GJB 9001C', description: '国军标质量管理体系' },
      { name: 'ISO 14001', description: '环境管理体系认证' },
    ];
  }

  @Get('news-categories')
  async newsCategories() {
    const categoryMap: Record<string, string> = {
      '公司动态': 'company',
      '行业新闻': 'industry',
      '荣誉资质': 'certification',
      '展会活动': 'exhibition',
    };
    const [total, categoryCounts] = await Promise.all([
      this.prisma.news.count({ where: { isPublished: true } }),
      this.prisma.news.groupBy({
        by: ['category'],
        where: { isPublished: true },
        _count: true,
      }),
    ]);
    const categories: Array<{ id: string; label: string; count: number }> = [
      { id: 'all', label: '全部资讯', count: total },
    ];
    categoryCounts.forEach((item: { category: string; _count: number }) => {
      const id = categoryMap[item.category];
      if (id) {
        categories.push({ id, label: item.category, count: item._count });
      }
    });
    return categories;
  }

  @Get('news-tags')
  newsTags() {
    return ['航空', '航天', '技术创新', '新品发布', '行业展会', '资质认证'];
  }
}
