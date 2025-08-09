import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AvailabilitySlot } from '../../entities/availability-slot.entity';

@Injectable()
export class AvailabilityService {
  constructor(
    @InjectRepository(AvailabilitySlot)
    private readonly repo: Repository<AvailabilitySlot>,
  ) {}

  list(providerId: string) {
    return this.repo.find({ where: { providerId } });
  }

  async upsert(providerId: string, slots: Array<{ startAt: string; endAt: string; recurrenceRule?: string | null }>) {
    await this.repo.delete({ providerId });
    const toSave = slots.map((s) =>
      this.repo.create({
        providerId,
        startAt: new Date(s.startAt),
        endAt: new Date(s.endAt),
        recurrenceRule: s.recurrenceRule ?? null,
      }),
    );
    return this.repo.save(toSave);
  }
}