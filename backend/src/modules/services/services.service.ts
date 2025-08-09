import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from '../../entities/service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service) private readonly repo: Repository<Service>,
  ) {}

  listByProvider(providerId: string) {
    return this.repo.find({ where: { providerId } });
  }

  create(dto: {
    providerId: string;
    category: string;
    title: string;
    description?: string | null;
    priceType?: 'fixed' | 'hourly';
    basePriceCents: number;
    currency?: string;
  }) {
    const s = this.repo.create({
      providerId: dto.providerId,
      category: dto.category,
      title: dto.title,
      description: dto.description ?? null,
      priceType: dto.priceType ?? 'fixed',
      basePriceCents: dto.basePriceCents,
      currency: dto.currency ?? 'USD',
    });
    return this.repo.save(s);
  }
}