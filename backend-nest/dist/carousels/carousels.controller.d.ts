import { CarouselsService } from './carousels.service';
export declare class CarouselsController {
    private readonly carouselsService;
    constructor(carouselsService: CarouselsService);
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
    create(body: any): Promise<{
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
    update(id: number, body: any): Promise<{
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
