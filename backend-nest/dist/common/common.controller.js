"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommonController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommonController = class CommonController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    health() {
        return { status: 'ok', message: 'API服务运行正常' };
    }
    stats() {
        return [
            { value: '50+', label: '专业产线' },
            { value: '20+', label: '专利技术' },
            { value: '100+', label: '检测项目' },
            { value: '500+', label: '服务客户' },
        ];
    }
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
    processSteps() {
        return [
            { title: '需求沟通', description: '深入了解客户需求，制定个性化解决方案' },
            { title: '方案设计', description: '专业团队进行产品设计和技术方案制定' },
            { title: '生产制造', description: '精密加工制造，严格质量管控' },
            { title: '测试验证', description: '全面测试确保产品性能符合要求' },
            { title: '交付服务', description: '准时交付，提供安装指导和技术支持' },
        ];
    }
    certifications() {
        return [
            { name: 'ISO 9001', description: '质量管理体系认证' },
            { name: 'AS9100', description: '航空航天质量管理体系' },
            { name: 'GJB 9001C', description: '国军标质量管理体系' },
            { name: 'ISO 14001', description: '环境管理体系认证' },
        ];
    }
    async newsCategories() {
        const categoryMap = {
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
        const categories = [
            { id: 'all', label: '全部资讯', count: total },
        ];
        categoryCounts.forEach((item) => {
            const id = categoryMap[item.category];
            if (id) {
                categories.push({ id, label: item.category, count: item._count });
            }
        });
        return categories;
    }
    newsTags() {
        return ['航空', '航天', '技术创新', '新品发布', '行业展会', '资质认证'];
    }
};
exports.CommonController = CommonController;
__decorate([
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "health", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "stats", null);
__decorate([
    (0, common_1.Get)('capabilities'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "capabilities", null);
__decorate([
    (0, common_1.Get)('process-steps'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "processSteps", null);
__decorate([
    (0, common_1.Get)('certifications'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "certifications", null);
__decorate([
    (0, common_1.Get)('news-categories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CommonController.prototype, "newsCategories", null);
__decorate([
    (0, common_1.Get)('news-tags'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommonController.prototype, "newsTags", null);
exports.CommonController = CommonController = __decorate([
    (0, common_1.Controller)('api'),
    __param(0, (0, common_1.Inject)(prisma_service_1.PrismaService)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommonController);
//# sourceMappingURL=common.controller.js.map