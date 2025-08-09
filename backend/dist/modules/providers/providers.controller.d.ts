import { ProvidersService } from './providers.service';
declare class CreateProviderDto {
    userId: string;
    bio?: string;
    coverageRadiusKm?: number;
    lat?: number;
    lng?: number;
}
export declare class ProvidersController {
    private readonly service;
    constructor(service: ProvidersService);
    create(dto: CreateProviderDto): Promise<import("../../entities/provider.entity").Provider[]>;
    findAll(): Promise<import("../../entities/provider.entity").Provider[]>;
    findOne(id: string): Promise<import("../../entities/provider.entity").Provider | null>;
}
export {};
