import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(query: {
        category?: string;
        search?: string;
    }): Promise<{
        id: number;
        name: string;
        category: string;
        description: string;
        image: string | null;
        specs: import("@prisma/client/runtime/library").JsonValue | null;
        features: string[];
        images: string[];
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        name: string;
        category: string;
        description: string;
        image: string | null;
        specs: import("@prisma/client/runtime/library").JsonValue | null;
        features: string[];
        images: string[];
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(body: any): Promise<{
        id: number;
        name: string;
        category: string;
        description: string;
        image: string | null;
        specs: import("@prisma/client/runtime/library").JsonValue | null;
        features: string[];
        images: string[];
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, body: any): Promise<{
        id: number;
        name: string;
        category: string;
        description: string;
        image: string | null;
        specs: import("@prisma/client/runtime/library").JsonValue | null;
        features: string[];
        images: string[];
        isActive: boolean;
        order: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
