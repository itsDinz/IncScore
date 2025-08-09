import { User } from './user.entity';
import { Provider } from './provider.entity';
import { Service } from './service.entity';
export declare class Booking {
    id: string;
    consumer: User;
    consumerId: string;
    provider: Provider;
    providerId: string;
    service: Service;
    serviceId: string;
    status: 'pending' | 'accepted' | 'declined' | 'in_progress' | 'completed' | 'cancelled';
    scheduledAt: Date | null;
    durationMin: number;
    address: string | null;
    location: string | null;
    priceQuoteCents: number;
    currency: string;
    paymentIntentId: string | null;
    createdAt: Date;
    updatedAt: Date;
}
