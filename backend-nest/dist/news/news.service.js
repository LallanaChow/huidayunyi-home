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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let NewsService = class NewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query) {
        const where = { isPublished: true };
        if (query.category)
            where.category = query.category;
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
    async findOne(id) {
        const news = await this.prisma.news.findUnique({ where: { id } });
        if (!news)
            throw new Error('新闻不存在');
        await this.prisma.news.update({
            where: { id },
            data: { viewCount: { increment: 1 } },
        });
        return news;
    }
    async create(data) {
        return this.prisma.news.create({ data });
    }
    async update(id, data) {
        return this.prisma.news.update({ where: { id }, data });
    }
    async delete(id) {
        await this.prisma.news.delete({ where: { id } });
        return { success: true };
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsService);
//# sourceMappingURL=news.service.js.map