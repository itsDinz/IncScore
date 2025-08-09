import { Repository } from 'typeorm';
import { Provider } from '../../entities/provider.entity';
export declare class ProvidersService {
    private readonly repo;
    constructor(repo: Repository<Provider>);
    create(dto: {
        userId: string;
        bio?: string;
        coverageRadiusKm?: number;
        lat?: number;
        lng?: number;
    }): Promise<Provider[]>;
    findAll(): Promise<Provider[]>;
    findOne(id: string): Promise<Provider | null>;
}
