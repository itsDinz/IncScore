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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const provider_entity_1 = require("../../entities/provider.entity");
const typeorm_2 = require("typeorm");
let SearchService = class SearchService {
    providerRepo;
    constructor(providerRepo) {
        this.providerRepo = providerRepo;
    }
    async findProvidersWithinRadius(params) {
        const { lat, lng, radiusKm = 30, category, limit = 50 } = params;
        const qb = this.providerRepo
            .createQueryBuilder('p')
            .leftJoinAndSelect('p.services', 's')
            .where('p.location IS NOT NULL')
            .andWhere(`ST_DWithin(p.location, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, :radiusMeters)`, { lat, lng, radiusMeters: radiusKm * 1000 })
            .orderBy(`ST_Distance(p.location, ST_SetSRID(ST_MakePoint(:lng2, :lat2), 4326)::geography)`, 'ASC')
            .setParameters({ lat2: lat, lng2: lng })
            .limit(limit);
        if (category) {
            qb.andWhere('s.category = :category', { category });
        }
        return qb.getMany();
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(provider_entity_1.Provider)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SearchService);
//# sourceMappingURL=search.service.js.map