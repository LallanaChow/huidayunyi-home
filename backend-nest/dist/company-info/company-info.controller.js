"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyInfoController = void 0;
const common_1 = require("@nestjs/common");
const company_info_service_1 = require("./company-info.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let CompanyInfoController = class CompanyInfoController {
    companyInfoService;
    constructor(companyInfoService) {
        this.companyInfoService = companyInfoService;
    }
    findAll() {
        return this.companyInfoService.findAll();
    }
    update(body) {
        return this.companyInfoService.update(body);
    }
};
exports.CompanyInfoController = CompanyInfoController;
__decorate([
    (0, common_1.Get)('api/company-info'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CompanyInfoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Put)('api/admin/company-info'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CompanyInfoController.prototype, "update", null);
exports.CompanyInfoController = CompanyInfoController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [company_info_service_1.CompanyInfoService])
], CompanyInfoController);
//# sourceMappingURL=company-info.controller.js.map