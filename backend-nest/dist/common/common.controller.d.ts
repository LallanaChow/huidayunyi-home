import { PrismaService } from '../prisma/prisma.service';
export declare class CommonController {
    private prisma;
    constructor(prisma: PrismaService);
    health(): {
        status: string;
        message: string;
    };
    stats(): {
        value: string;
        label: string;
    }[];
    capabilities(): {
        icon: string;
        title: string;
        description: string;
        features: string[];
    }[];
    processSteps(): {
        title: string;
        description: string;
    }[];
    certifications(): {
        name: string;
        description: string;
    }[];
    newsCategories(): Promise<{
        id: string;
        label: string;
        count: number;
    }[]>;
    newsTags(): string[];
}
