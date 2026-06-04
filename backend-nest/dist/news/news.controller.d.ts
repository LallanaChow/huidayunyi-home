import { NewsService } from './news.service';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    findAll(query: {
        category?: string;
        search?: string;
        page?: string;
        limit?: string;
    }): Promise<{
        data: {
            id: number;
            category: string;
            image: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            summary: string;
            content: string[];
            author: string;
            tags: string[];
            isPublished: boolean;
            viewCount: number;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<{
        id: number;
        category: string;
        image: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        summary: string;
        content: string[];
        author: string;
        tags: string[];
        isPublished: boolean;
        viewCount: number;
    }>;
    create(body: any): Promise<{
        id: number;
        category: string;
        image: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        summary: string;
        content: string[];
        author: string;
        tags: string[];
        isPublished: boolean;
        viewCount: number;
    }>;
    update(id: number, body: any): Promise<{
        id: number;
        category: string;
        image: string | null;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        summary: string;
        content: string[];
        author: string;
        tags: string[];
        isPublished: boolean;
        viewCount: number;
    }>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
