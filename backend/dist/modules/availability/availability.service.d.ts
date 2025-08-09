import { Repository } from 'typeorm';
import { AvailabilitySlot } from '../../entities/availability-slot.entity';
export declare class AvailabilityService {
    private readonly repo;
    constructor(repo: Repository<AvailabilitySlot>);
    list(providerId: string): Promise<AvailabilitySlot[]>;
    upsert(providerId: string, slots: Array<{
        startAt: string;
        endAt: string;
        recurrenceRule?: string | null;
    }>): Promise<AvailabilitySlot[]>;
}
