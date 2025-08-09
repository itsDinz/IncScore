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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const booking_entity_1 = require("../../entities/booking.entity");
let BookingsService = class BookingsService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(params) {
        const booking = this.repo.create({
            consumerId: params.consumerId,
            providerId: params.providerId,
            serviceId: params.serviceId,
            scheduledAt: params.scheduledAt ?? null,
            durationMin: params.durationMin ?? 60,
            address: params.address ?? null,
            location: params.lat != null && params.lng != null
                ? () => `ST_SetSRID(ST_MakePoint(${params.lng}, ${params.lat}), 4326)`
                : null,
            priceQuoteCents: params.priceQuoteCents,
            currency: params.currency ?? 'USD',
            status: 'pending',
        });
        return this.repo.save(booking);
    }
    findOne(id) {
        return this.repo.findOne({ where: { id } });
    }
    async setStatus(id, status) {
        await this.repo.update({ id }, { status });
        return this.findOne(id);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map