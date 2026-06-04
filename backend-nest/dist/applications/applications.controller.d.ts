import { ApplicationsService } from './applications.service';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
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
    create(body: any): Promise<{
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
    update(id: number, body: any): Promise<{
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
