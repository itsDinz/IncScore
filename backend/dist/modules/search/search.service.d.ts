import { Provider } from '../../entities/provider.entity';
import { Repository } from 'typeorm';
export declare class SearchService {
    private readonly providerRepo;
    constructor(providerRepo: Repository<Provider>);
    findProvidersWithinRadius(params: {
        lat: number;
        lng: number;
        radiusKm?: number;
        category?: string;
        limit?: number;
    }): Promise<Provider[]>;
}
