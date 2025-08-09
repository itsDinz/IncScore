import { AvailabilityService } from './availability.service';
declare class SlotDto {
    startAt: string;
    endAt: string;
    recurrenceRule?: string;
}
declare class UpsertBodyDto {
    slots: SlotDto[];
}
declare class IdParamDto {
    id: string;
}
export declare class AvailabilityController {
    private readonly service;
    constructor(service: AvailabilityService);
    list(params: IdParamDto): Promise<import("../../entities/availability-slot.entity").AvailabilitySlot[]>;
    upsert(params: IdParamDto, body: UpsertBodyDto): Promise<import("../../entities/availability-slot.entity").AvailabilitySlot[]>;
}
export {};
