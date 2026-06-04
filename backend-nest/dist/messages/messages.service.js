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
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MessagesService = class MessagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        if (!data.name || !data.phone || !data.message) {
            throw new Error('姓名、电话和留言内容为必填项');
        }
        return this.prisma.message.create({ data });
    }
    async findAll(query) {
        const where = {};
        if (query.isRead !== undefined)
            where.isRead = query.isRead === 'true';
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
    async markAsRead(id) {
        return this.prisma.message.update({ where: { id }, data: { isRead: true } });
    }
    async delete(id) {
        await this.prisma.message.delete({ where: { id } });
        return { success: true };
    }
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map