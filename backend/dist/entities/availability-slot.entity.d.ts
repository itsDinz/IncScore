import { Provider } from './provider.entity';
export declare class AvailabilitySlot {
    id: string;
    provider: Provider;
    providerId: string;
    startAt: Date;
    endAt: Date;
    recurrenceRule: string | null;
    createdAt: Date;
    updatedAt: Date;
}
