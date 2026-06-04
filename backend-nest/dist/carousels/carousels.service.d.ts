import { PrismaService } from '../prisma/prisma.service';
export declare class CarouselsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: number;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        tagline: string;
        buttonText: string;
        buttonLink: string | null;
        gradient: string | null;
    }[]>;
    create(data: any): Promise<{
        id: number;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        tagline: string;
        buttonText: string;
        buttonLink: string | null;
        gradient: string | null;
    }>;
    update(id: number, data: any): Promise<{
        id: number;
        description: string;
        image: string | null;
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        tagline: string;
        buttonText: string;
        buttonLink: string | null;
        gradient: string | null;
    }>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
