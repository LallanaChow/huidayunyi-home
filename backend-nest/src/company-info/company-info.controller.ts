import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { CompanyInfoService } from './company-info.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller()
export class CompanyInfoController {
  constructor(private readonly companyInfoService: CompanyInfoService) {}

  @Get('api/company-info')
  findAll() {
    return this.companyInfoService.findAll();
  }

  @Put('api/admin/company-info')
  @UseGuards(JwtAuthGuard)
  update(@Body() body: Record<string, string>) {
    return this.companyInfoService.update(body);
  }
}
