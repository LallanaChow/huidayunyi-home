import { CompanyInfoService } from './company-info.service';
export declare class CompanyInfoController {
    private readonly companyInfoService;
    constructor(companyInfoService: CompanyInfoService);
    findAll(): Promise<Record<string, string>>;
    update(body: Record<string, string>): Promise<{
        success: boolean;
    }>;
}
