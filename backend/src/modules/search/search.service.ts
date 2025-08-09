import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Provider } from '../../entities/provider.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Provider)
    private readonly providerRepo: Repository<Provider>,
  ) {}

  async findProvidersWithinRadius(params: {
    lat: number;
    lng: number;
    radiusKm?: number;
    category?: string;
    limit?: number;
  }) {
    const { lat, lng, radiusKm = 30, category, limit = 50 } = params;

    const qb = this.providerRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.services', 's')
      .where('p.location IS NOT NULL')
      .andWhere(
        `ST_DWithin(p.location, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, :radiusMeters)`,
        { lat, lng, radiusMeters: radiusKm * 1000 },
      )
      .orderBy(
        `ST_Distance(p.location, ST_SetSRID(ST_MakePoint(:lng2, :lat2), 4326)::geography)`,
        'ASC',
      )
      .setParameters({ lat2: lat, lng2: lng })
      .limit(limit);

    if (category) {
      qb.andWhere('s.category = :category', { category });
    }

    return qb.getMany();
  }
}