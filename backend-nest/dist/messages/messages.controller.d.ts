import { MessagesService } from './messages.service';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
    create(body: {
        name: string;
        company?: string;
        phone: string;
        email?: string;
        subject?: string;
        message: string;
    }): Promise<{
        message: string;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        company: string | null;
        phone: string;
        email: string | null;
        subject: string | null;
        isRead: boolean;
        reply: string | null;
    }>;
    findAll(query: {
        isRead?: string;
        page?: string;
        limit?: string;
    }): Promise<{
        data: {
            message: string;
            id: number;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            company: string | null;
            phone: string;
            email: string | null;
            subject: string | null;
            isRead: boolean;
            reply: string | null;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getUnreadCount(): Promise<{
        count: number;
    }>;
    markAsRead(id: number): Promise<{
        message: string;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        company: string | null;
        phone: string;
        email: string | null;
        subject: string | null;
        isRead: boolean;
        reply: string | null;
    }>;
    delete(id: number): Promise<{
        success: boolean;
    }>;
}
