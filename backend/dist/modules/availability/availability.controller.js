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
exports.AvailabilityController = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const availability_service_1 = require("./availability.service");
class SlotDto {
    startAt;
    endAt;
    recurrenceRule;
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SlotDto.prototype, "startAt", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SlotDto.prototype, "endAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SlotDto.prototype, "recurrenceRule", void 0);
class UpsertBodyDto {
    slots;
}
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], UpsertBodyDto.prototype, "slots", void 0);
class IdParamDto {
    id;
}
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], IdParamDto.prototype, "id", void 0);
let AvailabilityController = class AvailabilityController {
    service;
    constructor(service) {
        this.service = service;
    }
    list(params) {
        return this.service.list(params.id);
    }
    upsert(params, body) {
        return this.service.upsert(params.id, body.slots);
    }
};
exports.AvailabilityController = AvailabilityController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto]),
    __metadata("design:returntype", void 0)
], AvailabilityController.prototype, "list", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [IdParamDto, UpsertBodyDto]),
    __metadata("design:returntype", void 0)
], AvailabilityController.prototype, "upsert", null);
exports.AvailabilityController = AvailabilityController = __decorate([
    (0, common_1.Controller)('providers/:id/availability'),
    __metadata("design:paramtypes", [availability_service_1.AvailabilityService])
], AvailabilityController);
//# sourceMappingURL=availability.controller.js.map