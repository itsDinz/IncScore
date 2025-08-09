import { Repository } from 'typeorm';
import { Service } from '../../entities/service.entity';
export declare class ServicesService {
    private readonly repo;
    constructor(repo: Repository<Service>);
    listByProvider(providerId: string): Promise<Service[]>;
    create(dto: {
        providerId: string;
        category: string;
        title: string;
        description?: string | null;
        priceType?: 'fixed' | 'hourly';
        basePriceCents: number;
        currency?: string;
    }): Promise<Service>;
}
