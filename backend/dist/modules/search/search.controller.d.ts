import { SearchService } from './search.service';
declare class SearchQueryDto {
    lat: number;
    lng: number;
    limit?: number;
    radiusKm?: number;
    category?: string;
}
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    search(query: SearchQueryDto): Promise<import("../../entities/provider.entity").Provider[]>;
}
export {};
