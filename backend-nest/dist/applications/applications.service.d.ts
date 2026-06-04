import { PrismaService } from '../prisma/prisma.service';
export declare class ApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: number;
        name: string;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        icon: string;
        shortDesc: string;
        highlights: string[];
        stats: import("@prisma/client/runtime/library").JsonValue | null;
    }[]>;
    create(data: any): Promise<{
        id: number;
        name: string;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        icon: string;
        shortDesc: string;
        highlights: string[];
        stats: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    update(id: number, data: any): Promise<{
        id: number;
        name: string;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        icon: string;
        shortDesc: string;
        highlights: string[];
        stats: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
