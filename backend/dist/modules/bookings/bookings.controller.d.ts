import { BookingsService } from './bookings.service';
declare class CreateBookingDto {
    consumerId: string;
    providerId: string;
    serviceId: string;
    scheduledAt?: string;
    durationMin?: number;
    address?: string;
    lat?: number;
    lng?: number;
    priceQuoteCents: number;
    currency?: string;
}
declare class IdParamDto {
    id: string;
}
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    create(dto: CreateBookingDto): Promise<import("../../entities/booking.entity").Booking[]>;
    findOne(params: IdParamDto): Promise<import("../../entities/booking.entity").Booking | null>;
    accept(params: IdParamDto): Promise<import("../../entities/booking.entity").Booking | null>;
    start(params: IdParamDto): Promise<import("../../entities/booking.entity").Booking | null>;
    complete(params: IdParamDto): Promise<import("../../entities/booking.entity").Booking | null>;
    cancel(params: IdParamDto): Promise<import("../../entities/booking.entity").Booking | null>;
}
export {};
