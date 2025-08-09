import { ServicesService } from './services.service';
declare class CreateServiceDto {
    providerId: string;
    category: string;
    title: string;
    description?: string;
    priceType?: 'fixed' | 'hourly';
    basePriceCents: number;
    currency?: string;
}
declare class IdParamDto {
    id: string;
}
export declare class ServicesController {
    private readonly service;
    constructor(service: ServicesService);
    list(params: IdParamDto): Promise<import("../../entities/service.entity").Service[]>;
    create(dto: CreateServiceDto): Promise<import("../../entities/service.entity").Service>;
}
export {};
