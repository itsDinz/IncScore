import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provider } from '../../entities/provider.entity';

@Injectable()
export class ProvidersService {
  constructor(
    @InjectRepository(Provider)
    private readonly repo: Repository<Provider>,
  ) {}

  async create(dto: {
    userId: string;
    bio?: string;
    coverageRadiusKm?: number;
    lat?: number;
    lng?: number;
  }) {
    const provider = this.repo.create({
      userId: dto.userId,
      bio: dto.bio ?? null,
      coverageRadiusKm: dto.coverageRadiusKm ?? 5,
      location:
        dto.lat != null && dto.lng != null
          ? () => `ST_SetSRID(ST_MakePoint(${dto.lng}, ${dto.lat}), 4326)`
          : null,
    } as any);

    return this.repo.save(provider);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id } });
  }
}