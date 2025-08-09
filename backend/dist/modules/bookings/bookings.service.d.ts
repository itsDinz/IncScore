import { Repository } from 'typeorm';
import { Booking } from '../../entities/booking.entity';
export declare class BookingsService {
    private readonly repo;
    constructor(repo: Repository<Booking>);
    create(params: {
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
    }): Promise<Booking[]>;
    findOne(id: string): Promise<Booking | null>;
    setStatus(id: string, status: Booking['status']): Promise<Booking | null>;
}
