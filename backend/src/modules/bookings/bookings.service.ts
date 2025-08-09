import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from '../../entities/booking.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking) private readonly repo: Repository<Booking>,
  ) {}

  async create(params: {
    consumerId: string;
    providerId: string;
    serviceId: string;
    scheduledAt?: Date | null;
    durationMin?: number;
    address?: string | null;
    lat?: number;
    lng?: number;
    priceQuoteCents: number;
    currency?: string;
  }) {
    const booking = this.repo.create({
      consumerId: params.consumerId,
      providerId: params.providerId,
      serviceId: params.serviceId,
      scheduledAt: params.scheduledAt ?? null,
      durationMin: params.durationMin ?? 60,
      address: params.address ?? null,
      location:
        params.lat != null && params.lng != null
          ? () => `ST_SetSRID(ST_MakePoint(${params.lng}, ${params.lat}), 4326)`
          : null,
      priceQuoteCents: params.priceQuoteCents,
      currency: params.currency ?? 'USD',
      status: 'pending',
    } as any);
    return this.repo.save(booking);
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async setStatus(id: string, status: Booking['status']) {
    await this.repo.update({ id }, { status });
    return this.findOne(id);
  }
}